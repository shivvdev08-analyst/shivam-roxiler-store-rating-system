import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import AssistantPanel from './AssistantPanel';
import { Bot, Sparkles } from 'lucide-react';

const AssistantButton = () => {
  const { isAuthenticated, role } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // Assistant is available for ADMIN and STORE_OWNER
  if (!isAuthenticated || !['ADMIN', 'STORE_OWNER'].includes(role)) {
    return null;
  }

  return (
    <>
      <div className="fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-3 rounded-full shadow-2xl transition-all duration-200 hover:scale-105 cursor-pointer focus:outline-none focus:ring-4 focus:ring-blue-300"
          title="Roxiler AI Assistant"
        >
          <div className="relative">
            <Bot className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-400"></span>
            </span>
          </div>
          <span className="text-xs font-black tracking-wide hidden sm:inline">
            AI Assistant
          </span>
        </button>
      </div>

      <AssistantPanel
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        role={role}
      />
    </>
  );
};

export default AssistantButton;
