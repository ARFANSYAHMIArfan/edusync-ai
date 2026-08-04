import React, { useState } from 'react';
import axios from 'axios';
import { Send, Bot, User, Loader2 } from 'lucide-react';

export default function AIChat() {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hai Arfan! Saya EduSync AI. Ada apa-apa yang boleh saya bantu untuk pembelajaran atau projek anda hari ini?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userMessage }]);
    setLoading(true);

    try {
      // Hantar permintaan ke Backend Express
      const res = await axios.post('http://localhost:5000/api/generate', {
        prompt: userMessage
      });

      const aiReply = res.data.data.response;
      setMessages((prev) => [...prev, { sender: 'ai', text: aiReply }]);
    } catch (error) {
      console.error("Gagal berhubung dengan backend:", error);
      setMessages((prev) => [...prev, { sender: 'ai', text: 'Maaf, ralat berlaku semasa berhubung dengan pelayan AI.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-3xl mx-auto p-4 bg-gray-900 text-white">
      <div className="bg-gray-800 p-4 rounded-t-xl border-b border-gray-700 flex items-center gap-2">
        <Bot className="text-blue-400" />
        <h1 className="font-bold text-lg">EduSync AI Assistant</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-950 rounded-b-xl mb-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`p-2 rounded-full ${msg.sender === 'user' ? 'bg-blue-600' : 'bg-gray-700'}`}>
              {msg.sender === 'user' ? <User size={18} /> : <Bot size={18} />}
            </div>
            <div className={`p-3 rounded-2xl max-w-[80%] whitespace-pre-wrap ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-gray-800 text-gray-200 rounded-tl-none'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Loader2 className="animate-spin" size={16} />
            <span>AI sedang menaip jawapan...</span>
          </div>
        )}
      </div>

      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Taip soalan atau mesej anda di sini..."
          className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 text-white"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 px-5 rounded-xl flex items-center justify-center transition disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}