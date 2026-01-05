import Header from "./Header";
import IconBar from "./IconBar";
import UserList from "../users/UserList";
import ChatWindow from "../chat/ChatWindow";

export default function AppLayout() {
  return (
    <div className="h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <IconBar />
        <UserList />
        <ChatWindow />
      </div>
    </div>
  );
}
