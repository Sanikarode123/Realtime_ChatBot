import { useContext } from "react";
import { ChatContext } from "../context/ChatContext";

export default function useChat() {
  const { activeUser, messages, setMessages } = useContext(ChatContext);

  const sendMessage = (text) => {
    if (!activeUser || !text.trim()) return;

    const newMessage = {
      id: Date.now(),
      text,
      sender: "me",
      time: new Date(),
    };

    setMessages((prev) => ({
      ...prev,
      [activeUser]: [...(prev[activeUser] || []), newMessage],
    }));
  };

  const deleteMessage = (id) => {
    setMessages((prev) => ({
      ...prev,
      [activeUser]: prev[activeUser].filter((m) => m.id !== id),
    }));
  };

  const editMessage = (id, newText) => {
    setMessages((prev) => ({
      ...prev,
      [activeUser]: prev[activeUser].map((m) =>
        m.id === id ? { ...m, text: newText } : m
      ),
    }));
  };

  return { sendMessage, deleteMessage, editMessage };
}
