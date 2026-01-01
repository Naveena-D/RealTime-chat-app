import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import "./App.css";

const socket = io("http://localhost:5000");

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (message.trim() === "") return;

    socket.emit("send_message", message);
    setMessages((prev) => [...prev, { text: message, self: true }]);
    setMessage("");
  };

  useEffect(() => {
    socket.on("receive_message", (msg) => {
      setMessages((prev) => [...prev, { text: msg, self: false }]);
    });

    return () => socket.off("receive_message");
  }, []);

  return (
    <div className="chat-app">
      <h2>💬 Real-Time Chat</h2>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={msg.self ? "my-message" : "other-message"}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;