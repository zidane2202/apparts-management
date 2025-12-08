'use client';

import { useState, useRef, useEffect } from 'react';
import useStore from '../../store/useStore';
import ChatBubble from '../../components/ChatBubble';

export default function ChatPage() {
  const [input, setInput] = useState('');
  const { chatHistory, sendMessageToAI, isLoading } = useStore(); 
  const bottomRef = useRef(null);

  // Scroll automatique vers le bas à chaque nouveau message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isLoading]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessageToAI(input);
    setInput('');
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden h-[80vh] flex flex-col mt-4 border border-gray-100">
      
      {/* Header */}
      <div className="p-4 bg-dark text-white flex justify-between items-center">
        <div>
          <h2 className="m-0 text-lg font-bold">Assistant IA 🤖</h2>
          <p className="text-xs text-gray-300">Propulsé par Google Gemini</p>
        </div>
      </div>

      {/* Zone de messages */}
      <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
        {chatHistory.length === 0 && (
          <div className="text-center text-gray-400 mt-10">
            <p className="mb-2 text-4xl">👋</p>
            <p>Bonjour ! Je suis votre expert immobilier.</p>
            <p className="text-sm">Demandez-moi conseil pour votre futur logement.</p>
          </div>
        )}
        
        {chatHistory.map((msg, idx) => (
          <ChatBubble key={idx} message={msg} />
        ))}

        {/* Animation de chargement - CORRECTION DE L'APOSTROPHE ICI */}
        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="bg-gray-200 text-gray-500 px-4 py-3 rounded-2xl rounded-bl-none text-sm animate-pulse">
              L&apos;IA écrit... ✍️
            </div>
          </div>
        )}
        
        <div ref={bottomRef} />
      </div>

      {/* Zone de saisie */}
      <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ex: Je cherche un appartement calme à Paris..."
          disabled={isLoading}
          className="flex-1 p-3 rounded-full border border-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition disabled:bg-gray-100"
        />
        <button 
          onClick={handleSend} 
          disabled={isLoading}
          className="bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-rose-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Envoyer
        </button>
      </div>
    </div>
  );
}