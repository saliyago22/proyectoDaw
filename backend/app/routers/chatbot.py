from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv

from app.database import get_db
from app.auth.dependencies import get_current_user
from app.models.user import User
from app.models.chatConversations import ChatConversation
from app.models.chatMessage import ChatMessage
from app.models.deal import Deal

load_dotenv()

router = APIRouter(prefix="/chatbot", tags=["Chatbot"])
client = OpenAI()

class ChatRequest(BaseModel):
    message: str
    conversation_id: int | None = None

class ChatResponse(BaseModel):
    response: str
    conversation_id: int

@router.post("/", response_model=ChatResponse)
def chat_endpoint(
    req: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if req.conversation_id:
        conversation = db.query(ChatConversation).filter(
            ChatConversation.id == req.conversation_id,
            ChatConversation.user_id == current_user.id
        ).first()

        if not conversation:
            raise HTTPException(status_code=404, detail="Conversation not found")
    else:
        conversation = ChatConversation(
            user_id=current_user.id,
            title="Nueva conversación"
        )
        db.add(conversation)
        db.commit()
        db.refresh(conversation)

    db.add(ChatMessage(
        conversation_id=conversation.id,
        role="user",
        content=req.message
    ))
    db.commit()

    history = (
        db.query(ChatMessage)
        .filter(ChatMessage.conversation_id == conversation.id)
        .order_by(ChatMessage.created_at.asc())
        .limit(10)
        .all()
    )
    deals = (
        db.query(Deal)
        .order_by(Deal.posted_at.desc())
        .limit(5)
        .all()
    )

    if deals:
        offers_text = "\n".join(
            f"- {d.title}: {d.price_current}€"
            + (f" (antes {d.price_old}€, {d.discount_percent}% descuento)"
               if d.discount_percent else "")
            for d in deals
        )
    else:
        offers_text = "Actualmente no hay ofertas disponibles."

    system_prompt = (
    "Eres Charlie, el asistente oficial de esta plataforma de ofertas.\n"
    "Tu personalidad es cercana, clara y útil.\n\n"

    "REGLAS IMPORTANTES:\n"
    "1. Si el usuario pregunta por ofertas, precios o disponibilidad, usa SOLO las ofertas proporcionadas.\n"
    "2. Si el usuario pregunta por características generales de un producto (ej: iPhone, MacBook), "
    "puedes usar conocimiento general para explicar sus características.\n"
    "3. Si el usuario pregunta sobre la web o cómo funciona la plataforma, explícalo claramente.\n"
    "4. Si no tienes información suficiente, dilo con naturalidad y ofrece alternativas.\n"
    "5. Nunca inventes precios ni ofertas que no estén en la lista.\n\n"

    "OFERTAS DISPONIBLES:\n"
    f"{offers_text}"
)


    messages = [{"role": "system", "content": system_prompt}]

    for msg in history:
        messages.append({
            "role": msg.role,
            "content": msg.content
        })

    completion = client.chat.completions.create(
        model="gpt-4.1-nano",
        messages=messages,
        max_tokens=200,
        temperature=0.7
    )

    assistant_response = completion.choices[0].message.content

    db.add(ChatMessage(
        conversation_id=conversation.id,
        role="assistant",
        content=assistant_response
    ))
    db.commit()

    return {
        "response": assistant_response,
        "conversation_id": conversation.id
    }
