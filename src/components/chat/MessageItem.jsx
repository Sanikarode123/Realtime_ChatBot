import { useState } from "react";
import useChat from "../../hooks/useChat";

export default function MessageItem({ msg }) {
  const { deleteMessage, editMessage } = useChat();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(msg.text);

  return (
    <div className="flex justify-end group">
      <div className="bg-blue-500 text-white px-4 py-2 rounded-lg max-w-xs">
        {editing ? (
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={() => {
              editMessage(msg.id, text);
              setEditing(false);
            }}
            className="text-black px-2"
          />
        ) : (
          msg.text
        )}

        <div className="hidden group-hover:flex gap-2 text-xs mt-1">
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={() => deleteMessage(msg.id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}
