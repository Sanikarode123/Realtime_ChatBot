import { useState } from "react";
import useChat from "../../hooks/useChat";
import useTyping from "../../hooks/useTyping";

export default function MessageInput() {
  const [text, setText] = useState("");
  const { sendMessage } = useChat();
  const { startTyping } = useTyping();

  return (
    <div className="border-t p-4 flex gap-3">
      <input
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          startTyping();
        }}
        className="flex-1 border rounded-md px-4 py-2"
        placeholder="Type a message"
      />
      <button
        onClick={() => {
          sendMessage(text);
          setText("");
        }}
        className="bg-blue-600 text-white px-4 rounded-md"
      >
        Send
      </button>
    </div>
  );
}
