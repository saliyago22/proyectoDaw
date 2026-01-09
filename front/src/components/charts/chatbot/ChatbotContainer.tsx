import { useState } from "react";
import ChatbotButton from "./chatbotButton";
import ChatbotPanel from "./ChatbotPanel";

export default function ChatbotContainer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ChatbotButton onClick={() => setOpen(prev => !prev)} />
      {open && <ChatbotPanel onClose={() => setOpen(false)} />}
    </>
  );
}
