import ChatPanel from "./chat/ChatPanel"
import InputMessage from "./bottomPanel/InputMessage"

export default function MainLayout() {
  
  return (
    <div className="--theme" id="chat">
      <header></header>
      <div className="chat_box">
        <ChatPanel />
      </div>
      <div className="chat_panel">
        <InputMessage />
      </div>
      
    </div>
  );
}
