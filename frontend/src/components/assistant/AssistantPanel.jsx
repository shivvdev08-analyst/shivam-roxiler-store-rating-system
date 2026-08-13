import React, { useState, useRef, useEffect } from 'react';
import api from '../../utils/api';
import ChatMessage from './ChatMessage';
import SuggestedPrompts from './SuggestedPrompts';
import { Bot, Send, Trash2, Minus, Loader2, Sparkles } from 'lucide-react';

const AssistantPanel = ({ isOpen, onClose, role }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: role === 'ADMIN'
        ? '👋 Hello! I am the **Roxiler AI Assistant**. I can help you check platform stats, inspect user directory metrics, and query store ratings.'
        : '👋 Hello! I am your **Store AI Assistant**. Ask me about your store average rating, reviews, or rating breakdown!'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend = null) => {
    const queryText = textToSend || input;
    if (!queryText || !queryText.trim() || loading) return;

    const userMsg = { id: Date.now(), sender: 'user', text: queryText.trim() };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await api.post('/assistant/chat', { message: queryText.trim() });
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: res.data.reply,
        actionRequired: res.data.actionRequired
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Error in assistant chat:', err);
      const errorMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: err.response?.data?.message || 'Sorry, I encountered an error. Please try again.'
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: Date.now(),
        sender: 'bot',
        text: 'Chat history cleared. How can I assist you?'
      }
    ]);
  };

  const handleActionResolved = (resolutionText) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'bot', text: `ℹ️ ${resolutionText}` }
    ]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-20 right-5 z-50 w-full max-w-sm sm:max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[520px] animate-in zoom-in-95 duration-200">
      
      {/* Header */}
      <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="bg-blue-600 p-2 rounded-xl text-white">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h3 className="font-bold text-sm tracking-tight">Roxiler AI Assistant</h3>
              <span className="bg-blue-500/30 text-blue-300 text-[10px] font-bold px-1.5 py-0.5 rounded">
                AI
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Smart Data & Analytics Copilot</p>
          </div>
        </div>

        <div className="flex items-center space-x-1">
          <button
            type="button"
            onClick={handleClearChat}
            title="Clear Chat History"
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Minimize Assistant"
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 p-4 overflow-y-auto bg-slate-50/50">
        {messages.map((m) => (
          <ChatMessage
            key={m.id}
            message={m}
            onActionResolved={handleActionResolved}
          />
        ))}

        {loading && (
          <div className="flex items-center space-x-2 my-2 text-xs text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
            <span>Analyzing request...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Chips */}
      <div className="px-4 bg-white border-t border-slate-100">
        <SuggestedPrompts role={role} onSelectPrompt={(p) => handleSendMessage(p)} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Roxiler AI Assistant..."
          className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl disabled:opacity-50 transition-colors cursor-pointer shadow-xs"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>

    </div>
  );
};

export default AssistantPanel;
