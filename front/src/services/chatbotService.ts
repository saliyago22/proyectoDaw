import { api } from "./api";

export interface ChatResponse {
  response: string;
  conversation_id: number;
}

export const ChatbotService = {
  sendMessage(
    message: string,
    conversationId?: number
  ): Promise<ChatResponse> {
    const payload: {
      message: string;
      conversation_id?: number;
    } = {
      message,
    };

    if (conversationId) {
      payload.conversation_id = conversationId;
    }

    return api
      .post("/chatbot", payload)
      .then(res => res.data);
  },
};
