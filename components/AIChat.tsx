
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/gemini';
import { ChatMessage } from '../types';

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
}

const AIChat: React.FC<AIChatProps> = ({ isOpen, onClose, theme }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! I'm Nazmul's AI assistant. Ask me anything about his technical experience, backend transition, or how he can help your team." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const response = await getGeminiResponse(messages, input);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-y-0 right-0 z-[110] w-full max-w-md backdrop-blur-3xl border-l shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col transition-all duration-500 ease-out transform ${
      isOpen ? 'translate-x-0' : 'translate-x-full'
    } ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/90 border-slate-200'}`}>
      <div className={`p-8 border-b flex justify-between items-center ${theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'}`}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 8-9.04 9.06a2.82 2.82 0 1 0 3.98 3.98L16 12"/><circle cx="17" cy="7" r="5"/></svg>
          </div>
          <div>
            <h4 className={`font-black text-xs uppercase tracking-widest ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Nazmul Intelligence</h4>
            <div className="flex items-center gap-2 mt-1">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]"></span>
               <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Neural Engine Active</span>
            </div>
          </div>
        </div>
        <button onClick={onClose} className={`p-3 rounded-2xl transition-all ${theme === 'dark' ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-900/5'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 6-12 12"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth"
      >
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] px-6 py-5 rounded-[2rem] text-sm leading-relaxed shadow-xl ${
              m.role === 'user' 
                ? 'bg-gradient-to-br from-cyan-600 to-blue-600 text-white rounded-tr-none' 
                : theme === 'dark' 
                  ? 'bg-white/10 backdrop-blur-md text-slate-200 border border-white/10 rounded-tl-none'
                  : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className={`px-6 py-4 rounded-[1.5rem] rounded-tl-none border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'}`}>
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={`p-8 border-t backdrop-blur-md ${theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-white'}`}>
        <form onSubmit={handleSubmit} className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your architectural needs..." 
            className={`w-full border rounded-[1.5rem] pl-6 pr-16 py-5 text-sm transition-all outline-none ${
              theme === 'dark' 
                ? 'bg-white/5 border-white/10 text-white focus:border-cyan-400/50 focus:bg-white/10 placeholder:text-slate-600' 
                : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-cyan-500/50 focus:bg-white placeholder:text-slate-400'
            }`}
          />
          <button 
            type="submit"
            disabled={isLoading}
            className={`absolute right-3 top-3 bottom-3 px-4 rounded-[1.2rem] transition-all hover:scale-105 active:scale-90 disabled:opacity-50 ${
              theme === 'dark' ? 'bg-white text-slate-950 hover:bg-cyan-400' : 'bg-slate-900 text-white hover:bg-cyan-600'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </button>
        </form>
        <p className={`text-[10px] text-center mt-6 tracking-[0.3em] font-black uppercase ${theme === 'dark' ? 'text-slate-600' : 'text-slate-400'}`}>Core Processor: Gemini 3 Pro</p>
      </div>
    </div>
  );
};

export default AIChat;
