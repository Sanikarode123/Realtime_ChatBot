import { users } from "../../data/users";
import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";

export default function UserList() {
  const { activeUser, setActiveUser } = useContext(ChatContext);

  return (
    <div className="w-72 bg-blue-100 overflow-y-auto">
      {users.map((user) => (
        <div
          key={user}
          onClick={() => setActiveUser(user)}
          className={`px-6 py-5 border-b cursor-pointer
            ${activeUser === user ? "bg-blue-200 font-semibold" : ""}
          `}
        >
          {user}
        </div>
      ))}
    </div>
  );
}
