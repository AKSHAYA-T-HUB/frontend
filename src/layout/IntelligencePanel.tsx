import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Shield, 
  Brain, 
  Bell, 
  AlertCircle,
  ChevronRight,
  Cpu
} from 'lucide-react';
import Copilot from '../components/Copilot';
import ExplainabilityPanel from '../components/ExplainabilityPanel';
import { useStore } from '../store/useStore';

export const IntelligencePanel = () => {
  const { missions, activeMissionId } = useStore();
  const activeMission = missions.find(m => m.id === activeMissionId);

  return (
    <aside className="w-[360px] border-l border-slate-800 bg-navy-900/50 flex flex-col h-screen sticky top-0 z-30 overflow-hidden">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-navy-900/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Cpu size={16} className="text-neon-blue" />
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Intelligence Panel</h2>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
          <span className="text-[10px] font-mono text-neon-green uppercase">Live</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto terminal-scrollbar p-4 space-y-4">
        {/* AI Copilot Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <Zap size={12} className="text-amber-400" />
              Mission Copilot
            </h3>
          </div>
          <div className="h-[320px] glass-panel overflow-hidden">
            <Copilot embedded />
          </div>
        </section>

        {/* Explainability Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <Brain size={12} className="text-neon-purple" />
              AI Reasoning
            </h3>
          </div>
          <div className="glass-panel p-4">
            <ExplainabilityPanel />
          </div>
        </section>

        {/* Alerts & Notifications */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <Bell size={12} className="text-neon-blue" />
              Operational Alerts
            </h3>
            <span className="text-[9px] font-bold text-neon-blue bg-neon-blue/10 px-1.5 py-0.5 rounded">2 New</span>
          </div>
          <div className="space-y-2">
            {[
              { type: 'warning', msg: 'Resource bottleneck detected in Sector 4', time: '2m ago' },
              { type: 'info', msg: 'Simulation scenario "Premium" completed', time: '5m ago' }
            ].map((alert, i) => (
              <div key={i} className="glass-panel p-3 flex items-start gap-3 hover:bg-navy-800/60 transition-colors cursor-pointer group">
                <div className={`mt-0.5 ${alert.type === 'warning' ? 'text-amber-400' : 'text-neon-blue'}`}>
                  <AlertCircle size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-slate-300 leading-tight mb-1">{alert.msg}</p>
                  <span className="text-[9px] font-mono text-slate-500 uppercase">{alert.time}</span>
                </div>
                <ChevronRight size={12} className="text-slate-600 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="p-4 border-t border-slate-800 bg-navy-900/80">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-mono text-slate-500 uppercase">System Integrity</span>
          <span className="text-[10px] font-bold text-neon-green">99.9%</span>
        </div>
        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-neon-green" style={{ width: '99.9%' }} />
        </div>
      </div>
    </aside>
  );
};
