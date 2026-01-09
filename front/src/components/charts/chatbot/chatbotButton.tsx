import { Fab } from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";

type Props = {
  onClick: () => void;
};

export default function ChatbotButton({ onClick }: Props) {
  return (
    <Fab
      color="primary"
      onClick={onClick}
      sx={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 1300,
      }}
    >
      <ChatIcon />
    </Fab>
  );
}
