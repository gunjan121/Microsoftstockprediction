import React, { useState } from "react";

type Message = {
  from: "user" | "bot";
  text: string;
};

type ChatbotProps = {
  currentPrice: number;
  signal: string;
  prediction: number | null;
};

const Chatbot: React.FC<ChatbotProps> = ({ currentPrice, signal, prediction }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "bot",
      text: "Hello! I'm your Stock Prediction Assistant. Ask me anything about Microsoft, stock prediction, or indicators.",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { from: "user", text: input };
    setMessages(prev => [...prev, userMessage]);

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          current_price: currentPrice,
          signal: signal,
          prediction: prediction,
        }),
      });

      const data = await response.json();

      setMessages(prev => [...prev, { from: "bot", text: data.reply }]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { from: "bot", text: "Error connecting to chatbot server." },
      ]);
    }

    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-white border rounded-lg shadow-lg p-4 z-50">
      <div className="h-64 overflow-y-auto mb-2">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`my-1 p-2 rounded ${
              msg.from === "user"
                ? "bg-blue-100 text-right"
                : "bg-gray-100 text-left"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 border rounded px-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask me anything..."
        />
        <button
          className="bg-blue-600 text-white px-4 rounded"
          onClick={handleSend}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
