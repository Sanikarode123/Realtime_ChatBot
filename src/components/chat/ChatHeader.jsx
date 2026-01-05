import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";

export default function ChatHeader() {
  const { activeUser } = useContext(ChatContext);

  if (!activeUser) return null;

  return (
    <div className="h-14 border-b flex items-center px-4 font-semibold">
      {activeUser}
    </div>
  );
}
