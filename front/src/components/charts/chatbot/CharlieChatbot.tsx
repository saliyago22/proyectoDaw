import { useState } from "react";
import {
    Box,
    Fab,
    Typography,
    IconButton,
    Chip,
    Avatar,
    TextField,
    CircularProgress,
} from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import { ChatbotService } from "../../../services/chatbotService";
import ReactMarkdown from "react-markdown";
import type { ReactNode } from "react";


const PRIMARY_BLUE = "#4f7cff";

type Message = {
    from: "user" | "bot";
    text: string;
};

export default function CharlieChatbot() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { from: "bot", text: "¡Hola! Soy Charlie." },
        { from: "bot", text: "¿En qué puedo ayudarte hoy?" },
    ]);
    const [input, setInput] = useState("");
    const [conversationId, setConversationId] = useState<number | undefined>();
    const [loading, setLoading] = useState(false);

    const sendMessage = async (text: string) => {
        if (!text.trim() || loading) return;

        setMessages(prev => [...prev, { from: "user", text }]);
        setInput("");
        setLoading(true);

        try {
            const res = await ChatbotService.sendMessage(
                text,
                conversationId
            );

            setConversationId(res.conversation_id);

            setMessages(prev => [
                ...prev,
                { from: "bot", text: res.response },
            ]);
        } catch (err) {
            setMessages(prev => [
                ...prev,
                {
                    from: "bot",
                    text: "Ha ocurrido un error. Inténtalo de nuevo.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* BOTÓN FLOTANTE */}
            <Fab
                onClick={() => setOpen(prev => !prev)}
                sx={{
                    position: "fixed",
                    bottom: 24,
                    right: 24,
                    backgroundColor: PRIMARY_BLUE,
                    color: "#fff",
                    zIndex: 1400,
                    "&:hover": { backgroundColor: "#3f6ae0" },
                }}
            >
                <ChatIcon />
            </Fab>

            {/* CHAT */}
            {open && (
                <Box
                    sx={{
                        position: "fixed",
                        bottom: 90,
                        right: 24,
                        width: 340,
                        height: 480,
                        backgroundColor: "#fff",
                        borderRadius: 4,
                        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                        display: "flex",
                        flexDirection: "column",
                        overflow: "hidden",
                        zIndex: 1400,
                    }}
                >
                    {/* HEADER */}
                    <Box
                        sx={{
                            px: 2,
                            py: 1.5,
                            background: `linear-gradient(135deg, ${PRIMARY_BLUE}, #6fa3ff)`,
                            color: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Avatar sx={{ bgcolor: "#fff", color: PRIMARY_BLUE }}>🤖</Avatar>
                            <Box>
                                <Typography fontWeight={600}>Charlie</Typography>
                                <Typography fontSize={12} sx={{ opacity: 0.9 }}>● Online</Typography>
                            </Box>
                        </Box>

                        <IconButton onClick={() => setOpen(false)} size="small">
                            <CloseIcon sx={{ color: "#fff" }} />
                        </IconButton>
                    </Box>

                    {/* MENSAJES */}
                    <Box
                        sx={{
                            flex: 1,
                            p: 2,
                            display: "flex",
                            flexDirection: "column",
                            gap: 1.5,
                            overflowY: "auto",
                            backgroundColor: "#f6f8fc",
                        }}
                    >
                        {messages.map((msg, i) => (
                            <Box
                                key={i}
                                sx={{
                                    alignSelf: msg.from === "user" ? "flex-end" : "flex-start",
                                    backgroundColor: msg.from === "user" ? PRIMARY_BLUE : "#fff",
                                    color: msg.from === "user" ? "#fff" : "#333",
                                    px: 2,
                                    py: 1,
                                    borderRadius: 3,
                                    maxWidth: "75%",
                                }}
                            >
                                {msg.from === "bot" ? (
                                    <ReactMarkdown
                                        components={{
                                            p: ({ children }: { children: ReactNode }) => (
                                                <Typography fontSize={14} mb={1}>
                                                    {children}
                                                </Typography>
                                            ),
                                            li: ({ children }: { children: ReactNode }) => (
                                                <li>
                                                    <Typography fontSize={14}>{children}</Typography>
                                                </li>
                                            ),
                                            strong: ({ children }: { children: ReactNode }) => (
                                                <Typography component="span" fontWeight={600}>
                                                    {children}
                                                </Typography>
                                            ),
                                        }}
                                    >
                                        {msg.text}
                                    </ReactMarkdown>
                                ) : (
                                    <Typography fontSize={14}>{msg.text}</Typography>
                                )}
                            </Box>
                        ))}
                        {loading && (
                            <Box sx={{ alignSelf: "flex-start", px: 2 }}>
                                <CircularProgress size={18} />
                            </Box>
                        )}

                        {/* Respuestas rápidas */}
                        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                            <Chip
                                label="Ver ofertas"
                                onClick={() => sendMessage("Quiero ver ofertas")}
                                variant="outlined"
                                sx={{ borderColor: PRIMARY_BLUE, color: PRIMARY_BLUE }}
                            />
                            <Chip
                                label="Ayuda"
                                onClick={() => sendMessage("Necesito ayuda")}
                                variant="outlined"
                                sx={{ borderColor: PRIMARY_BLUE, color: PRIMARY_BLUE }}
                            />
                        </Box>
                    </Box>

                    {/* INPUT */}
                    <Box
                        sx={{
                            p: 1.5,
                            borderTop: "1px solid #eee",
                            display: "flex",
                            gap: 1,
                        }}
                    >
                        <TextField
                            placeholder="Escribe un mensaje…"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            size="small"
                            fullWidth
                            onKeyDown={e => {
                                if (e.key === "Enter") {
                                    sendMessage(input);
                                }
                            }}
                        />
                        <IconButton
                            onClick={() => sendMessage(input)}
                            disabled={loading}
                            sx={{
                                backgroundColor: PRIMARY_BLUE,
                                color: "#fff",
                                "&:hover": { backgroundColor: "#3f6ae0" },
                            }}
                        >
                            <SendIcon />
                        </IconButton>
                    </Box>
                </Box>
            )}
        </>
    );
}
