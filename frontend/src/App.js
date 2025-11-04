import React, { useState } from "react";
import Login from "./Login";

function App() {
  const [user, setUser] = useState(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSignOut = () => {
    setUser(null);
    setMessages([]);
  };

  const sendMessage = async () => {
    if (!input) return;

    setMessages([...messages, { text: input, type: "user" }]);
    const messageToSend = input;
    setInput("");

    try {
      const res = await fetch(
        "http://127.0.0.1:5001/interactive-ai-ba6ba/us-central1/sendMessage",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: messageToSend }),
        }
      );
      const data = await res.json();
      setMessages(prev => [...prev, { text: data.reply, type: "bot" }]);
    } catch (err) {
      setMessages(prev => [...prev, { text: "Error contacting AI.", type: "bot" }]);
    }
  };

  if (!user) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column"
      }}>
        <Login onLogin={setUser} />
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Welcome, {user.email}</h1>
        <button onClick={handleSignOut}>Sign Out</button>
      </div>

      <div
        style={{
          border: "1px solid gray",
          padding: "10px",
          height: "300px",
          overflowY: "scroll",
          marginBottom: "10px"
        }}
      >
        {messages.map((m, i) => (
          <div key={i} style={{ textAlign: m.type === "user" ? "right" : "left" }}>
            <b>{m.type === "user" ? "You" : "Bot"}:</b> {m.text}
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        style={{ width: "80%", marginRight: "10px" }}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
