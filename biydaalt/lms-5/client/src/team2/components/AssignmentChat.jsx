import React, { useState, useRef, useEffect } from "react";
import { Send, User, GraduationCap } from "lucide-react";

const AssignmentChat = ({ assignment, teacherName = "Багш" }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() === "") return;

    const message = {
      id: messages.length + 1,
      sender: "student",
      text: newMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, message]);
    setNewMessage("");

    // Simulate teacher response after a delay
    setTimeout(() => {
      const teacherResponse = {
        id: messages.length + 2,
        sender: "teacher",
        text: "Таны асуултыг хүлээн авлаа. Удахгүй хариулах болно.",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, teacherResponse]);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        backgroundColor: "#ffffff",
        maxWidth: "680px",
        overflow: "hidden",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
      }}
    >
      {/* Chat Header */}
      <div
        style={{
          backgroundColor: "#f9fafb",
          borderBottom: "1px solid #e5e7eb",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            backgroundColor: "#3b82f6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <GraduationCap size={20} style={{ color: "#ffffff" }} />
        </div>
        <div>
          <h3
            style={{
              color: "#1f2937",
              fontSize: "15px",
              fontWeight: "600",
              margin: "0 0 2px 0",
            }}
          >
            {teacherName}
          </h3>
          <p
            style={{
              color: "#6b7280",
              fontSize: "12px",
              margin: 0,
            }}
          >
            {assignment?.course || "Хичээлийн багш"}
          </p>
        </div>
      </div>

      {/* Messages Container */}
      <div
        style={{
          height: "400px",
          overflowY: "auto",
          padding: "20px",
          backgroundColor: "#fafafa",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {messages.map((message) => (
          <div
            key={message.id}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems:
                message.sender === "student" ? "flex-end" : "flex-start",
              gap: "4px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: "8px",
                flexDirection:
                  message.sender === "student" ? "row-reverse" : "row",
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  backgroundColor:
                    message.sender === "teacher" ? "#3b82f6" : "#ff5722",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {message.sender === "teacher" ? (
                  <GraduationCap size={14} style={{ color: "#ffffff" }} />
                ) : (
                  <User size={14} style={{ color: "#ffffff" }} />
                )}
              </div>

              {/* Message Bubble */}
              <div
                style={{
                  maxWidth: "75%",
                  padding: "10px 14px",
                  borderRadius: "12px",
                  backgroundColor:
                    message.sender === "teacher" ? "#ffffff" : "#ff5722",
                  color: message.sender === "teacher" ? "#374151" : "#ffffff",
                  fontSize: "13px",
                  lineHeight: "1.5",
                  boxShadow:
                    message.sender === "teacher"
                      ? "0 1px 2px rgba(0, 0, 0, 0.05)"
                      : "0 1px 3px rgba(255, 87, 34, 0.3)",
                  border:
                    message.sender === "teacher" ? "1px solid #e5e7eb" : "none",
                }}
              >
                {message.text}
              </div>
            </div>

            {/* Timestamp */}
            <div
              style={{
                fontSize: "11px",
                color: "#9ca3af",
                paddingLeft: message.sender === "teacher" ? "36px" : "0",
                paddingRight: message.sender === "student" ? "36px" : "0",
              }}
            >
              {formatTime(message.timestamp)}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div
        style={{
          borderTop: "1px solid #e5e7eb",
          padding: "16px 20px",
          backgroundColor: "#ffffff",
          display: "flex",
          gap: "12px",
          alignItems: "flex-end",
        }}
      >
        <textarea
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Асуултаа энд бичнэ үү..."
          rows={1}
          style={{
            flex: 1,
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            padding: "10px 12px",
            fontSize: "13px",
            fontFamily: "inherit",
            resize: "none",
            outline: "none",
            transition: "border-color 0.15s ease",
            color: "#374151",
            backgroundColor: "#ffffff",
            maxHeight: "120px",
            lineHeight: "1.5",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
        />
        <button
          onClick={handleSendMessage}
          disabled={newMessage.trim() === ""}
          style={{
            backgroundColor: newMessage.trim() === "" ? "#d1d5db" : "#ff5722",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            padding: "10px 16px",
            fontSize: "13px",
            fontWeight: "500",
            cursor: newMessage.trim() === "" ? "not-allowed" : "pointer",
            transition: "background-color 0.15s ease",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontFamily: "inherit",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            if (newMessage.trim() !== "") {
              e.target.style.backgroundColor = "#e64a19";
            }
          }}
          onMouseLeave={(e) => {
            if (newMessage.trim() !== "") {
              e.target.style.backgroundColor = "#ff5722";
            }
          }}
        >
          <Send size={16} />
          Илгээх
        </button>
      </div>
    </div>
  );
};

export default AssignmentChat;
