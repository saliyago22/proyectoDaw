import { Box, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

type Props = {
  onClose: () => void;
};

export default function ChatbotPanel({ onClose }: Props) {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 90,
        right: 24,
        width: 320,
        height: 420,
        backgroundColor: "#fff",
        borderRadius: 3,
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        zIndex: 1300,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          borderBottom: "1px solid #eee",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography fontWeight={600}>Chatbot</Typography>
        <IconButton size="small" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Body */}
      <Box sx={{ flex: 1, p: 2, fontSize: 14 }}>
        Hola ¿En qué puedo ayudarte?
      </Box>

      {/* Input */}
      <Box sx={{ p: 2, borderTop: "1px solid #eee" }}>
        <input
          placeholder="Escribe un mensaje…"
          style={{
            width: "100%",
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid #ddd",
          }}
        />
      </Box>
    </Box>
  );
}
