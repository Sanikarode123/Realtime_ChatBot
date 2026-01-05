import { useContext } from "react";
import { ChatContext } from "../context/ChatContext";

export default function useTyping() {
  const { setIsTyping } = useContext(ChatContext);

  const startTyping = () => {
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 2000);
  };

  return { startTyping };
}
