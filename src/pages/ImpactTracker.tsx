import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Users, TrendingUp, Globe, Wind, Droplets, Trash2, Sun } from 'lucide-react';
import { useStore } from '../store/useStore';
import { PageHeader } from '../components/PageHeader';
import { clsx } from 'clsx';

export default function ImpactTracker() {
  const { activeMissionId, missions } = useStore();
  const activeMission = missions.find(m => m.id === activeMissionId);

  if (!activeMission) return <div className="p-8 text-slate-500">No active mission for impact tracking.</div>;

  const { impact } = activeMission.intelligence;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 space-y-6 max-w-[1600px] mx-auto"
    >
      <PageHeader 
        title="Impact Tracker" 
        subtitle="ESG Intelligence & Social Metrics"
        actions={
          <div className="px-4 py-1.5 rounded-lg bg-neon-green/10 border border-neon-green/20 text-neon-green flex items-center gap-3">
            <Globe size={14} />
            <span className="text-[10px] font-bold uppercase tracking-widest">ESG Rating: AA+</span>
          </div>
        }
      />

      <div className="grid grid-cols-3 gap-6">
        {[
          { 
            label: 'Environmental', 
            value: impact.environmental, 
            icon: Leaf, 
            color: 'text-neon-green', 
            bg: 'bg-neon-green/10',
            metrics: [
              { label: 'Carbon Footprint', val: `${impact.carbonFootprint}t CO2e`, icon: Wind },
              { label: 'Water Usage', val: '12.4k L', icon: Droplets },
              { label: 'Waste Diverted', val: '85%', icon: Trash2 }
            ]
          },
          { 
            label: 'Social', 
            value: impact.social, 
            icon: Users, 
            color: 'text-neon-blue', 
            bg: 'bg-neon-blue/10',
            metrics: [
              { label: 'Local Employment', val: '142 Jobs' },
              { label: 'Diversity Index', val: '0.84' },
              { label: 'Public Sentiment', val: 'Positive', color: 'text-neon-blue' }
            ]
          },
          { 
            label: 'Economic', 
            value: impact.economic, 
            icon: TrendingUp, 
            color: 'text-neon-purple', 
            bg: 'bg-neon-purple/10',
            metrics: [
              { label: 'Local Spend', val: '₹4.2L' },
              { label: 'ROI Forecast', val: '2.4x' },
              { label: 'Market Growth', val: '+1.2%', color: 'text-neon-purple' }
            ]
          }
        ].map((section, i) => (
          <div key={i} className="glass-panel p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className={clsx("w-10 h-10 rounded-xl flex items-center justify-center", section.bg, section.color)}>
                <section.icon size={20} />
              </div>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{section.label}</span>
            </div>
            <div className="space-y-1">
              <h2 className="text-3xl font-black text-white tracking-tight">{section.value}%</h2>
              <p className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-bold">Sustainability Index</p>
            </div>
            <div className="space-y-3 pt-4 border-t border-slate-800">
              {section.metrics.map((m, j) => (
                <div key={j} className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 flex items-center gap-2">
                    {m.icon && <m.icon size={12} />}
                    {m.label}
                  </span>
                  <span className={clsx("font-bold", m.color || "text-white")}>{m.val}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel p-6">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-6 flex items-center gap-2">
          <Sun size={16} className="text-amber-400" />
          Sustainability Recommendations
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            {[
              'Switch to solar-powered logistics hubs for 12% carbon reduction.',
              'Implement zero-waste catering protocols to hit 95% diversion target.',
              'Partner with local NGOs to increase social impact score by 15 points.'
            ].map((rec, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-navy-900/50 border border-slate-700/30">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-green mt-1.5 shrink-0" />
                <p className="text-[11px] text-slate-300 leading-relaxed">{rec}</p>
              </div>
            ))}
          </div>
          <div className="bg-navy-900/50 border border-slate-700/30 rounded-xl p-6 flex items-center justify-center border-dashed">
            <p className="text-[9px] font-mono text-slate-600 uppercase tracking-[0.3em]">Impact Visualization Matrix</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
