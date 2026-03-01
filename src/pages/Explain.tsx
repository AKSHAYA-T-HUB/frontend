import React from 'react';
import { motion } from 'motion/react';
import { 
  Lightbulb, 
  Brain, 
  Target, 
  Shield, 
  Zap, 
  MessageSquare,
  ChevronRight,
  Database
} from 'lucide-react';

export default function Explain() {
  const insights = [
    { 
      agent: 'Researcher', 
      decision: 'Prioritized Reliance Industries for sponsorship.', 
      reasoning: 'Historical data shows 85% conversion rate for energy sector sponsors in campus events. High CSR budget availability detected.',
      confidence: 94
    },
    { 
      agent: 'Writer', 
      decision: 'Adopted "Startup" tone for TechSummit pitch.', 
      reasoning: 'Target audience is Gen-Z students and tech founders. Formal tone has 30% lower engagement in this demographic.',
      confidence: 88
    },
    { 
      agent: 'Designer', 
      decision: 'Selected Cyberpunk vibe for event posters.', 
      reasoning: 'Matches the "Hackathon" theme. Previous A/B testing shows 40% higher click-through on neon-themed visuals.',
      confidence: 82
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Decision <span className="text-neon-blue">Insights</span></h1>
          <p className="text-sm text-slate-500">AI explainability and autonomous reasoning transparency.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-xl bg-navy-800 border border-slate-700 flex items-center gap-3">
            <Brain size={16} className="text-neon-purple" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Reasoning Engine: Active</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 space-y-6">
          <h3 className="font-bold text-slate-200 flex items-center gap-2">
            <Lightbulb size={18} className="text-neon-blue" />
            Autonomous Reasoning Logs
          </h3>
          <div className="space-y-4">
            {insights.map((insight, i) => (
              <div key={i} className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4 hover:border-neon-blue/30 transition-all group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-navy-900 border border-slate-700 flex items-center justify-center text-neon-blue">
                      <Zap size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">{insight.agent} Agent</h4>
                      <p className="text-[10px] text-slate-500 uppercase font-mono">Decision ID: AI-{i+100}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-mono text-slate-500 uppercase">Confidence</p>
                    <p className="text-sm font-bold text-neon-blue">{insight.confidence}%</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-navy-900/50 border border-slate-700/50">
                  <p className="text-xs font-bold text-white mb-2">Decision: {insight.decision}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{insight.reasoning}</p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[9px] font-bold text-slate-500 uppercase">Constraint-Based</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[9px] font-bold text-slate-500 uppercase">RAG-Informed</span>
                  </div>
                  <button className="flex items-center gap-1 text-[10px] font-bold text-neon-blue opacity-0 group-hover:opacity-100 transition-opacity">
                    View Full Trace <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-4 space-y-6">
          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-6">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <Shield size={18} className="text-neon-green" />
              Governance Guardrails
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Budget Cap Compliance', status: 'Passed' },
                { label: 'Ethical Sourcing Policy', status: 'Passed' },
                { label: 'Campus Safety Standards', status: 'Verified' },
                { label: 'Data Privacy (GDPR/DPDP)', status: 'Passed' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-navy-900/50 border border-slate-700/30">
                  <span className="text-xs text-slate-400">{item.label}</span>
                  <span className="text-[10px] font-bold text-neon-green uppercase">{item.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <MessageSquare size={18} className="text-neon-blue" />
              AI Feedback Loop
            </h3>
            <p className="text-xs text-slate-500">The system learns from your approvals and rejections. Current learning rate: 0.05.</p>
            <div className="flex items-center gap-4 pt-2">
              <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-neon-blue" style={{ width: '65%' }} />
              </div>
              <span className="text-[10px] font-bold text-white">65% Optimized</span>
            </div>
          </div>

          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <Database size={18} className="text-neon-purple" />
              Knowledge Base
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] text-slate-500">
                <span>Vector Embeddings</span>
                <span>12.4K</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-500">
                <span>Retrieved Contexts</span>
                <span>842</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
