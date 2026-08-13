import React from 'react';
import { Sparkles } from 'lucide-react';

const SuggestedPrompts = ({ role, onSelectPrompt }) => {
  const adminPrompts = [
    'How many users are registered?',
    'How many stores are active?',
    'How many ratings were submitted?',
    'Which store has the highest average rating?',
    'Show recent submitted ratings.'
  ];

  const ownerPrompts = [
    'What is my average rating?',
    'How many users rated my store?',
    'What is my current rating distribution?'
  ];

  const prompts = role === 'ADMIN' ? adminPrompts : role === 'STORE_OWNER' ? ownerPrompts : [];

  if (prompts.length === 0) return null;

  return (
    <div className="py-2 space-y-1.5">
      <div className="flex items-center space-x-1 text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">
        <Sparkles className="h-3 w-3" />
        <span>Suggested Queries</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {prompts.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSelectPrompt(p)}
            className="text-[11px] font-medium text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 hover:border-blue-200 px-2.5 py-1 rounded-xl transition-all cursor-pointer text-left"
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedPrompts;
