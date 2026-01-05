import { createContext, useState } from "react";

export const ChatContext = createContext();

export function ChatProvider({ children }) {
  const [activeUser, setActiveUser] = useState(null);

  // messages stored per user
  const [messages, setMessages] = useState({});

  // typing indicator
  const [isTyping, setIsTyping] = useState(false);

  return (
    <ChatContext.Provider
      value={{
        activeUser,
        setActiveUser,
        messages,
        setMessages,
        isTyping,
        setIsTyping,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}
