import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Target, 
  Zap, 
  Shield, 
  TrendingUp, 
  MapPin, 
  Calendar,
  CheckCircle2,
  Globe
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatCurrency } from '../utils/formatters';
import { clsx } from 'clsx';

export default function Overview() {
  const { missions, activeMissionId, settings } = useStore();
  const activeMission = missions.find(m => m.id === activeMissionId);
  const useShorthand = settings.useShorthandCurrency;

  if (!activeMission) return <div className="p-8 text-slate-500">No active mission.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Executive <span className="text-neon-blue">Overview</span></h1>
          <p className="text-sm text-slate-500">High-level mission status and strategic event governance.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-full bg-neon-green/10 border border-neon-green/20 text-neon-green text-[10px] font-bold uppercase">
            Live Deployment
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 space-y-8">
          <div className="bg-gradient-to-br from-navy-800 to-navy-900 border border-slate-700/50 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Zap size={120} className="text-neon-blue" />
            </div>
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-neon-blue/20 rounded-2xl flex items-center justify-center text-neon-blue">
                  <Target size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">{activeMission.name}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <Globe size={12} className="text-neon-blue" />
                    <span className="text-[10px] font-bold text-neon-blue uppercase tracking-widest">{activeMission.category}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">{activeMission.goal}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-8 pt-4">
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Mission Status</p>
                  <p className="text-lg font-bold text-neon-green uppercase">{activeMission.status}</p>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Budget Health</p>
                  <p className="text-lg font-bold text-white">{formatCurrency(activeMission.budget.total, settings.currency, useShorthand)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">AI Confidence</p>
                  <p className="text-lg font-bold text-neon-blue">{activeMission.intelligence.confidence}%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-slate-200 flex items-center gap-2">
                <Shield size={18} className="text-neon-purple" />
                Governance Score
              </h3>
              <div className="flex items-end gap-4">
                <span className="text-4xl font-black text-white">92</span>
                <span className="text-xs text-neon-green font-bold mb-2">EXCELLENT</span>
              </div>
              <p className="text-xs text-slate-500">Compliance with campus regulations and financial transparency standards is high.</p>
            </div>

            <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-slate-200 flex items-center gap-2">
                <TrendingUp size={18} className="text-neon-blue" />
                Engagement Forecast
              </h3>
              <div className="flex items-end gap-4">
                <span className="text-4xl font-black text-white">4.5K</span>
                <span className="text-xs text-neon-blue font-bold mb-2">ATTENDEES</span>
              </div>
              <p className="text-xs text-slate-500">Predictive models suggest a 15% increase in student participation vs last year.</p>
            </div>
          </div>
        </div>

        <div className="col-span-4 space-y-6">
          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-6">
            <h3 className="font-bold text-slate-200">Mission Timeline</h3>
            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-800">
              {[
                { label: 'Phase 1: Research', date: 'Oct 15', status: 'Completed' },
                { label: 'Phase 2: Sponsorship', date: 'Oct 28', status: 'Active' },
                { label: 'Phase 3: Logistics', date: 'Nov 10', status: 'Pending' },
                { label: 'Phase 4: Execution', date: 'Dec 05', status: 'Pending' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 relative z-10">
                  <div className={clsx(
                    "w-6 h-6 rounded-full flex items-center justify-center border-2",
                    item.status === 'Completed' ? "bg-neon-green/20 border-neon-green text-neon-green" :
                    item.status === 'Active' ? "bg-neon-blue/20 border-neon-blue text-neon-blue animate-pulse" :
                    "bg-navy-900 border-slate-800 text-slate-700"
                  )}>
                    {item.status === 'Completed' ? <CheckCircle2 size={12} /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-200">{item.label}</p>
                    <p className="text-[10px] text-slate-500">{item.date} • {item.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-slate-200">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all text-center">
                <MapPin size={16} className="mx-auto mb-2 text-neon-blue" />
                <span className="text-[10px] font-bold uppercase">Venue</span>
              </button>
              <button className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all text-center">
                <Calendar size={16} className="mx-auto mb-2 text-neon-purple" />
                <span className="text-[10px] font-bold uppercase">Schedule</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
