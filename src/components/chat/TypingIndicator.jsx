import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";

export default function TypingIndicator() {
  const { isTyping } = useContext(ChatContext);

  return isTyping ? (
    <div className="px-4 text-sm text-gray-400">Typing...</div>
  ) : null;
}
