import { useEffect, useState } from "react";
import axios from "axios";

function Messages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/contact");
      setMessages(res.data.contacts);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="messages-page">
      <h1>Contact Messages</h1>

      {messages.map((msg) => (
        <div key={msg._id} className="card">
          <h3>{msg.name}</h3>
          <p>{msg.email}</p>
          <p>{msg.message}</p>
          <small>
            {new Date(msg.createdAt).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
}

export default Messages;