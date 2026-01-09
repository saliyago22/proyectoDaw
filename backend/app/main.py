from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from app.database import engine, Base
from app.routers import users, deals, comments, chatbot
from fastapi.middleware.cors import CORSMiddleware
from app.auth.router import router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Deals API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173" ,
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Routers
app.include_router(users.router)
app.include_router(deals.router)
app.include_router(router)
app.include_router(comments.router)
app.include_router(chatbot.router)

@app.get("/")
def root():
    return {"status": "API running"}
