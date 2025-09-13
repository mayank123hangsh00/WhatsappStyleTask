import React, { useState, useEffect } from "react";
import axios from "../api/axios";

function ChatWindow() {
  const [chats, setChats] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("/chats").then((res) => setChats(res.data));
  }, []);

  const sendMessage = () => {
    if (!message.trim()) return;
    axios
      .post("/chats", { senderId: 1, receiverId: 2, message })
      .then((res) => setChats([...chats, res.data]));
    setMessage("");
  };

  return (
    <div className="chat-window">
      <div className="messages">
        {chats.map((c) => (
          <div key={c.id} className="chat-bubble">
            <b>{c.sender}:</b> {c.message}
          </div>
        ))}
      </div>
      <div className="input-area">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type message"
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatWindow;
