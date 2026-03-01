import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, TrendingUp, Zap, Activity, Radar, ShieldCheck, AlertTriangle } from 'lucide-react';
import { useStore } from '../store/useStore';
import { PageHeader } from '../components/PageHeader';

export default function RiskRadar() {
  const { activeMissionId, missions } = useStore();
  const activeMission = missions.find(m => m.id === activeMissionId);

  if (!activeMission) return <div className="p-8 text-slate-500">No active mission for risk analysis.</div>;

  const { riskFactors, risk } = activeMission.intelligence;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 space-y-6 max-w-[1600px] mx-auto"
    >
      <PageHeader 
        title="Risk Radar" 
        subtitle="Predictive Threat Assessment"
        actions={
          <div className={clsx(
            "px-4 py-1.5 rounded-lg border flex items-center gap-3",
            risk === 'low' ? 'bg-neon-green/10 border-neon-green/20 text-neon-green' :
            risk === 'medium' ? 'bg-amber-400/10 border-amber-400/20 text-amber-400' :
            'bg-red-500/10 border-red-500/20 text-red-500'
          )}>
            <ShieldAlert size={14} />
            <span className="text-[10px] font-bold uppercase tracking-widest">{risk.toUpperCase()} RISK</span>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-6">
        {/* Risk Heatmap Visualization */}
        <div className="col-span-8 glass-panel p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Radar size={200} className="text-neon-blue" />
          </div>
          
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-6 flex items-center gap-2">
            <Activity size={14} className="text-neon-blue" />
            Live Threat Matrix
          </h3>

          <div className="grid grid-cols-2 gap-4">
            {riskFactors.length > 0 ? riskFactors.map((factor) => (
              <div key={factor.id} className="bg-navy-900/50 border border-slate-700/30 rounded-xl p-4 space-y-4 hover:border-neon-blue/30 transition-all group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={clsx(
                      "w-2 h-2 rounded-full",
                      factor.severity === 'low' ? 'bg-neon-green' :
                      factor.severity === 'medium' ? 'bg-amber-400' : 'bg-red-500'
                    )} />
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">{factor.type}</span>
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 uppercase">{factor.probability}% Prob.</span>
                </div>
                
                <p className="text-[11px] text-slate-400 leading-relaxed">{factor.mitigation}</p>
                
                <div className="pt-2 flex items-center justify-between border-t border-slate-800">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={12} className="text-neon-blue" />
                    <span className="text-[9px] font-bold text-neon-blue uppercase">Mitigation Active</span>
                  </div>
                  <button className="text-[9px] font-bold text-slate-500 hover:text-white uppercase transition-colors">Details</button>
                </div>
              </div>
            )) : (
              <div className="col-span-2 h-48 flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800 rounded-2xl">
                <ShieldCheck size={32} className="mb-4 opacity-20" />
                <p className="text-xs uppercase tracking-widest">No critical threats identified</p>
              </div>
            )}
          </div>
        </div>

        {/* Outcome Prediction Engine */}
        <div className="col-span-4 space-y-6">
          <div className="glass-panel p-6 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 flex items-center gap-2">
              <TrendingUp size={14} className="text-neon-purple" />
              Outcome Prediction
            </h3>
            
            <div className="space-y-6">
              {[
                { label: 'Success Probability', value: '84%', color: 'bg-neon-blue', width: '84%' },
                { label: 'Public Sentiment', value: 'Positive', color: 'bg-neon-purple', width: '72%' },
                { label: 'Resource Strain', value: 'Moderate', color: 'bg-amber-400', width: '45%' }
              ].map((metric, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[9px] font-mono uppercase tracking-widest">
                    <span className="text-slate-500">{metric.label}</span>
                    <span className={metric.color.replace('bg-', 'text-')}>{metric.value}</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: metric.width }} className={clsx("h-full", metric.color)} />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-navy-900/50 border border-slate-700/30">
                <Zap size={14} className="text-amber-400 shrink-0" />
                <div>
                  <p className="text-[10px] font-bold text-white uppercase">AI Insight</p>
                  <p className="text-[9px] text-slate-500 leading-tight">Increasing venue budget by 12% reduces failure likelihood by 18%.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 flex items-center gap-2">
              <AlertTriangle size={14} className="text-amber-400" />
              Contingency Plans
            </h3>
            <div className="space-y-2">
              {['Weather Backup Alpha', 'Logistics Plan B', 'Emergency Funding'].map((plan, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-navy-900/50 border border-slate-700/30 group hover:border-neon-blue/30 transition-all">
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">{plan}</span>
                  <button className="px-3 py-1 rounded-lg bg-slate-800 text-[9px] font-bold text-neon-blue uppercase hover:bg-neon-blue hover:text-navy-900 transition-all">Deploy</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

import { clsx } from 'clsx';
