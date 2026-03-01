import React from 'react';
import { motion } from 'motion/react';
import { Brain, Info, ShieldAlert, Target, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function ExplainabilityPanel() {
  const { activeMissionId, missions } = useStore();
  const activeMission = missions.find(m => m.id === activeMissionId);

  if (!activeMission) return null;

  const { reasoning, confidence, risk } = activeMission.intelligence;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 bg-neon-blue/20 rounded-lg flex items-center justify-center text-neon-blue">
          <Brain size={18} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">AI Explainability</h3>
          <p className="text-[10px] text-slate-500 font-mono uppercase">Decision Transparency Layer</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase">Confidence Score</span>
            <span className="text-xs font-bold text-neon-blue">{confidence}%</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${confidence}%` }}
              className="h-full bg-neon-blue"
            />
          </div>
        </div>

        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase">Risk Level</span>
            <span className={`text-xs font-bold uppercase ${
              risk === 'low' ? 'text-neon-green' :
              risk === 'medium' ? 'text-amber-400' : 'text-red-500'
            }`}>{risk}</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: risk === 'low' ? '30%' : risk === 'medium' ? '60%' : '90%' }}
              className={`h-full ${
                risk === 'low' ? 'bg-neon-green' :
                risk === 'medium' ? 'bg-amber-400' : 'bg-red-500'
              }`}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-navy-800/30 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2 text-neon-blue">
            <Target size={14} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Classification Reasoning</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed italic">
            "{reasoning.classification}"
          </p>
        </div>

        <div className="bg-navy-800/30 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2 text-amber-400">
            <ShieldAlert size={14} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Risk Assessment Logic</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {reasoning.riskAssessment}
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest px-1">Influencing Factors</span>
          <div className="flex flex-wrap gap-2">
            {reasoning.influencingFactors.map((factor, i) => (
              <div key={i} className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-slate-800/50 border border-slate-700 text-[10px] text-slate-300">
                <CheckCircle2 size={10} className="text-neon-blue" />
                {factor}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
