import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import TypingIndicator from "./TypingIndicator";
import MessageInput from "./MessageInput";

export default function ChatWindow() {
  return (
    <div className="flex-1 bg-white flex flex-col">
      <ChatHeader />
      <MessageList />
      <TypingIndicator />
      <MessageInput />
    </div>
  );
}
