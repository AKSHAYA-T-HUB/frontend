import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Bot, Sparkles, Zap, Shield, Target, Cpu } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Copilot({ embedded = false }: { embedded?: boolean }) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Mission Copilot active. Ready for strategic orchestration. How can I assist with your mission objectives?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const { askCopilot } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!query.trim()) return;

    const userMsg = query;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setQuery('');
    setIsTyping(true);

    const aiResponse = await askCopilot(userMsg);
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
  };

  const content = (
    <div className={`flex flex-col h-full ${embedded ? '' : 'bg-navy-900/90 backdrop-blur-2xl border border-slate-700 rounded-3xl shadow-2xl overflow-hidden'}`}>
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-navy-800/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-neon-blue/20 rounded-lg flex items-center justify-center text-neon-blue">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase italic tracking-tighter">AI Mission <span className="text-neon-blue">Copilot</span></h3>
            <p className="text-[10px] text-neon-blue font-mono uppercase tracking-widest">Strategic Intelligence Active</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-neon-blue/10 text-neon-blue text-[8px] font-bold uppercase">
            <Cpu size={10} />
            Neural Link
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 terminal-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-[11px] leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-neon-blue text-navy-900 font-bold rounded-tr-none' 
                : 'bg-navy-800 border border-slate-700 text-slate-200 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-navy-800 border border-slate-700 p-3 rounded-2xl rounded-tl-none flex gap-1">
              <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 bg-neon-blue rounded-full" />
              <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 bg-neon-blue rounded-full" />
              <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 bg-neon-blue rounded-full" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-800 bg-navy-800/30">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Consult Mission Intelligence..."
            className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 pl-4 pr-10 text-[11px] text-white focus:outline-none focus:border-neon-blue transition-all"
          />
          <button 
            onClick={handleSend}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-neon-blue hover:scale-110 transition-transform"
          >
            <Send size={14} />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[
            { label: 'Risk', icon: Shield },
            { label: 'ROI', icon: Target },
            { label: 'Flow', icon: Zap },
          ].map((btn) => (
            <button key={btn.label} className="flex items-center justify-center gap-1.5 py-1 rounded-lg bg-navy-900 border border-slate-700/50 text-[8px] font-bold text-slate-500 uppercase hover:text-neon-blue hover:border-neon-blue/30 transition-all">
              <btn.icon size={10} />
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  if (embedded) return content;

  return (
    <div className="h-full">
      {content}
    </div>
  );
}
