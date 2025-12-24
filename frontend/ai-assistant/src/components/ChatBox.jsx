import React, { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import robotImg from "../assets/robot.png";
import "./ChatBox.css";
import remarkGfm from "remark-gfm";

function ChatBox({ sendMessage, userName, handleUserName, selectedOption, goBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const shouldAutoScroll = useRef(false);

  useEffect(() => {
    if (!userName) {
      setTyping(true);
      setTimeout(() => {
        setMessages([
          {
            sender: "robot",
            text: "Hi! I'm Byron 🤖. Before we begin, what's your name?"
          }
        ]);
        setTyping(false);
      }, 600);
    } else {
      setMessages([
        {
          sender: "robot",
          text: `Welcome back, **${userName}** 👋\n\n${getMessageByOption()}`
        }
      ]);
    }
  }, [selectedOption]);

  useEffect(() => {
    if (shouldAutoScroll.current) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      shouldAutoScroll.current = false;
    }
  }, [messages]);

  const getMessageByOption = () => {
    switch (selectedOption) {
      case "concepts": return "What do you want to learn about finance?";
      case "budget": return "Tell me about your idea of a budget";
      default: return "What do you want to do?";
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const currentInput = input.trim();
    setInput("");

    if (!userName) {
      handleUserName(currentInput);
      setMessages(prev => [...prev, { sender: "robot", text: `Great, ${currentInput}! ${getMessageByOption()}` }]);
      return;
    }

    shouldAutoScroll.current = true;
    setMessages(prev => [...prev, { sender: "user", text: currentInput }]);
    
    try {
      setTyping(true);
      const answer = await sendMessage(currentInput);
      setTimeout(() => {
        shouldAutoScroll.current = true;
        setMessages(prev => [...prev, { sender: "robot", text: answer }]);
        setTyping(false);
      }, 600);
    } catch (err) {
      setMessages(prev => [...prev, { sender: "robot", text: "An error occurred." }]);
      setTyping(false);
    }
  };

  return (
    <div className="chat-box">
      {/* HEADER: Organizado con Flexbox */}
      <div className="chat-header">
        <div className="header-info">
          <img src={robotImg} alt="byron" className="header-icon" />
          <span className="bot-name">Byron AI</span>
        </div>
        <button className="back-button" onClick={goBack}>
          Menu
        </button>
      </div>

      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.sender === "user" ? "user-msg-container" : "robot-msg-container"}>
            <div className={msg.sender === "user" ? "user-msg" : "robot-msg"}>
              {msg.sender === "robot" ? (
                <div className="markdown-content">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.text}</ReactMarkdown>
                </div>
              ) : (
                <span>{msg.text}</span>
              )}
            </div>
          </div>
        ))}

        {typing && (
          <div className="robot-msg-container">
            <div className="robot-msg typing-box">
              <div className="typing-animation">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type your message..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default ChatBox;