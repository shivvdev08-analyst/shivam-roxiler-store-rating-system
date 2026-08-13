import React from 'react';
import ConfirmAction from './ConfirmAction';
import { Bot, User } from 'lucide-react';

const ChatMessage = ({ message, onActionResolved }) => {
  const isUser = message.sender === 'user';

  // Format bold text and newlines into readable JSX
  const formatText = (text) => {
    if (!text) return null;

    const lines = text.split('\n');
    return lines.map((line, idx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={idx} className={idx > 0 ? 'mt-1' : ''}>
          {parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={pIdx} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className={`flex items-start space-x-2.5 my-2.5 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      <div className={`p-2 rounded-xl text-white font-bold flex-shrink-0 ${
        isUser ? 'bg-blue-600' : 'bg-slate-900'
      }`}>
        {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5 text-blue-400" />}
      </div>

      <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
        isUser
          ? 'bg-blue-600 text-white font-medium rounded-tr-xs'
          : 'bg-slate-100 text-slate-800 border border-slate-200/80 rounded-tl-xs'
      }`}>
        {formatText(message.text)}

        {message.actionRequired && (
          <ConfirmAction
            actionRequired={message.actionRequired}
            onResolved={onActionResolved}
          />
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
