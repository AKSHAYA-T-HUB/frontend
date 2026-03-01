import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, 
  Search, 
  ChevronDown, 
  ChevronRight, 
  Clock, 
  FileText, 
  Brain,
  Code
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { clsx } from 'clsx';

const JSONViewer = ({ data }: { data: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-black/20 rounded-lg border border-slate-800 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-2 text-[10px] font-mono text-slate-500 hover:bg-slate-800/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Code size={12} />
          <span>RAW_DATA_OBJECT</span>
        </div>
        {isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <pre className="p-4 text-[10px] font-mono text-neon-blue bg-navy-900/50 overflow-x-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MemoryCard = ({ entry }: { entry: any }) => (
  <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-5 space-y-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={clsx(
          "p-2 rounded-lg",
          entry.type === 'decision' ? "bg-neon-purple/10 text-neon-purple" :
          entry.type === 'retrieval' ? "bg-neon-blue/10 text-neon-blue" :
          "bg-neon-green/10 text-neon-green"
        )}>
          {entry.type === 'decision' ? <Brain size={16} /> : 
           entry.type === 'retrieval' ? <Search size={16} /> : 
           <FileText size={16} />}
        </div>
        <div>
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">{entry.agent} Agent</h4>
          <p className="text-[10px] text-slate-500 font-mono">{entry.type.toUpperCase()}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
        <Clock size={10} />
        {new Date(entry.timestamp).toLocaleTimeString()}
      </div>
    </div>
    
    <p className="text-xs text-slate-400 leading-relaxed">
      {entry.content.summary || "No summary provided for this memory entry."}
    </p>

    <JSONViewer data={entry.content} />
  </div>
);

export default function Memory() {
  const { memory } = useStore();

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Memory <span className="text-neon-blue">& Context</span></h1>
          <p className="text-sm text-slate-500">Shared short-term memory state and RAG-retrieved document context.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-xl bg-navy-800 border border-slate-700 flex items-center gap-3">
            <Database size={16} className="text-neon-blue" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Vector DB: Connected</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-4 space-y-6">
          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-6">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <Brain size={18} className="text-neon-purple" />
              Shared Context State
            </h3>
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-navy-900/50 border border-slate-700/50 space-y-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase">Current Mission Focus</span>
                <p className="text-xs text-slate-300">Campus Leadership Fundraising</p>
              </div>
              <div className="p-3 rounded-xl bg-navy-900/50 border border-slate-700/50 space-y-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase">Active Constraints</span>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-0.5 rounded bg-neon-blue/10 text-neon-blue text-[9px] font-bold border border-neon-blue/20">BUDGET: $5K</span>
                  <span className="px-2 py-0.5 rounded bg-neon-purple/10 text-neon-purple text-[9px] font-bold border border-neon-purple/20">TONE: STARTUP</span>
                  <span className="px-2 py-0.5 rounded bg-neon-green/10 text-neon-green text-[9px] font-bold border border-neon-green/20">DEADLINE: 48H</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-6">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <FileText size={18} className="text-neon-blue" />
              Retrieved Documents (RAG)
            </h3>
            <div className="space-y-3">
              {[
                'Sponsorship_Guidelines_2025.pdf',
                'Previous_TechConf_Report.docx',
                'Campus_Marketing_Policy.pdf'
              ].map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-navy-900/50 border border-slate-700/50 hover:border-neon-blue/30 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <FileText size={14} className="text-slate-500 group-hover:text-neon-blue" />
                    <span className="text-xs text-slate-400 group-hover:text-slate-200">{doc}</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-600" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-8">
          <div className="flex items-center gap-3 mb-6">
            <Clock size={18} className="text-slate-500" />
            <h3 className="font-bold text-slate-200">Decision & Observation Timeline</h3>
          </div>
          <div className="space-y-4">
            {memory.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-center gap-4 border-2 border-dashed border-slate-800 rounded-3xl opacity-30">
                <Database size={48} />
                <p className="text-sm">No memory logs recorded for this session yet.</p>
              </div>
            ) : (
              memory.map((entry) => (
                <MemoryCard key={entry.id} entry={entry} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
