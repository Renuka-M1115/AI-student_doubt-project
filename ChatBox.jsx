import React, { useEffect, useState } from "react";

function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [ws, setWs] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:8000/ws/chat");

    socket.onopen = () => {
      console.log("✅ WebSocket connected");
    };

    socket.onmessage = (event) => {
      console.log("📩 Received:", event.data);
      setMessages((prev) => [...prev, event.data]);
    };

    socket.onerror = (err) => {
      console.log("❌ WebSocket error", err);
    };

    socket.onclose = () => {
      console.log("⚠️ WebSocket closed");
    };

    setWs(socket);

    return () => socket.close();
  }, []);

  const sendMessage = () => {
    if (!input || !ws) return;

    const msg = `${user.role.toUpperCase()} - ${user.username}: ${input}`;

    ws.send(msg);
    setInput("");
  };

  return (
    <div style={styles.container}>
      <h3>💬 Live Chat</h3>

      <div style={styles.chatBox}>
        {messages.length === 0 && (
          <p style={{ color: "#888" }}>No messages yet...</p>
        )}

        {messages.map((m, i) => (
          <div key={i} style={styles.msg}>
            {m}
          </div>
        ))}
      </div>

      <div style={styles.inputBox}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type message..."
        />

        <button style={styles.btn} onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginTop: "20px",
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  chatBox: {
    height: "250px",
    overflowY: "auto",
    border: "1px solid #ddd",
    padding: "10px",
    marginBottom: "10px",
  },
  msg: {
    padding: "6px",
    borderBottom: "1px solid #eee",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
  btn: {
    background: "#4f46e5",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default ChatBox;