import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";
import MessageItem from "./MessageItem";

export default function MessageList() {
  const { activeUser, messages } = useContext(ChatContext);

  if (!activeUser) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        Select a user to start chatting
      </div>
    );
  }

  const userMessages = messages[activeUser] || [];

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {userMessages.map((msg, index) => {
        const prev = userMessages[index - 1];
        const showDate =
          !prev ||
          new Date(prev.time).toDateString() !==
            new Date(msg.time).toDateString();

        return (
          <div key={msg.id}>
            {showDate && (
              <div className="text-center text-xs text-gray-400 my-2">
                {new Date(msg.time).toDateString()}
              </div>
            )}
            <MessageItem msg={msg} />
          </div>
        );
      })}
    </div>
  );
}
