import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Users, 
  Box, 
  Truck, 
  Activity, 
  Play, 
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatCurrency } from '../utils/formatters';
import { PageHeader } from '../components/PageHeader';
import { clsx } from 'clsx';

export default function Simulation() {
  const { activeMissionId, missions, settings, runSimulation } = useStore();
  const [isSimulating, setIsSimulating] = useState(false);
  const activeMission = missions.find(m => m.id === activeMissionId);

  const handleRunSimulation = async () => {
    if (!activeMissionId) return;
    setIsSimulating(true);
    await new Promise(resolve => setTimeout(resolve, 3000));
    runSimulation(activeMissionId);
    setIsSimulating(false);
  };

  if (!activeMission) return <div className="p-8 text-slate-500">No active mission for simulation.</div>;

  const simulations = activeMission.simulations || [];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 space-y-6 max-w-[1600px] mx-auto"
    >
      <PageHeader 
        title="Digital Twin" 
        subtitle="Operational Simulation Environment"
        actions={
          <button 
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className="flex items-center gap-2 px-6 py-2 rounded-xl bg-neon-blue text-navy-900 font-bold uppercase tracking-widest hover:bg-white transition-all disabled:opacity-50 text-xs"
          >
            {isSimulating ? <RefreshCw size={14} className="animate-spin" /> : <Play size={14} />}
            {isSimulating ? 'Processing Twin...' : 'Run Digital Twin'}
          </button>
        }
      />

      <div className="grid grid-cols-12 gap-6">
        {/* Main Simulation View */}
        <div className="col-span-8 space-y-6">
          <div className="glass-panel p-8 aspect-video relative overflow-hidden flex items-center justify-center bg-navy-900/40">
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div className="w-full h-full bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px]" />
            </div>
            
            {isSimulating ? (
              <div className="text-center space-y-4">
                <Cpu size={48} className="mx-auto text-neon-blue animate-pulse" />
                <p className="text-[10px] font-mono text-neon-blue uppercase tracking-[0.2em]">Synthesizing Operational Data...</p>
              </div>
            ) : simulations.length > 0 ? (
              <div className="w-full h-full flex flex-col items-center justify-center space-y-12">
                <div className="grid grid-cols-3 gap-16 w-full px-12">
                  {[
                    { icon: Users, label: 'Crowd Flow', value: 'Optimized' },
                    { icon: Box, label: 'Supply Chain', value: 'Stable' },
                    { icon: Truck, label: 'Logistics', value: 'Efficient' }
                  ].map((stat, i) => (
                    <div key={i} className="text-center space-y-3">
                      <stat.icon size={24} className="mx-auto text-slate-500" />
                      <div>
                        <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{stat.label}</p>
                        <p className="text-lg font-black text-white tracking-tight">{stat.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="w-48 h-48 border-2 border-neon-blue/20 rounded-full flex items-center justify-center relative">
                  <div className="absolute inset-0 border-2 border-neon-blue border-t-transparent rounded-full animate-spin [animation-duration:10s]" />
                  <Activity size={32} className="text-neon-blue" />
                </div>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.3em]">Twin Active: Real-time Modeling Engaged</p>
              </div>
            ) : (
              <div className="text-center space-y-4 opacity-40">
                <Play size={48} className="mx-auto text-slate-700" />
                <p className="text-[10px] uppercase tracking-widest text-slate-500">Run simulation to initialize twin modeling</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            {simulations.map((scenario) => (
              <div key={scenario.id} className="glass-panel p-5 space-y-4 hover:border-neon-blue/30 transition-all cursor-pointer group">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{scenario.name}</span>
                  <div className={clsx(
                    "w-1.5 h-1.5 rounded-full",
                    scenario.riskLevel === 'low' ? "bg-neon-green" :
                    scenario.riskLevel === 'medium' ? "bg-amber-400" : "bg-red-500"
                  )} />
                </div>
                <h3 className="text-lg font-black text-white tracking-tight">{formatCurrency(scenario.budget, settings.currency, true)}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-[9px] text-slate-500 uppercase font-bold">
                    <span>Utilization</span>
                    <span>{Math.round(scenario.metrics.resourceUtilization * 100)}%</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-neon-blue" style={{ width: `${scenario.metrics.resourceUtilization * 100}%` }} />
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed italic">"{scenario.expectedOutcome}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Failure Point Detection & Recommendations */}
        <div className="col-span-4 space-y-6">
          <div className="glass-panel p-6 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 flex items-center gap-2">
              <AlertTriangle size={14} className="text-red-500" />
              Failure Point Detection
            </h3>
            
            <div className="space-y-4">
              {[
                { label: 'Crowd Bottleneck', prob: '12%', status: 'Safe' },
                { label: 'Supply Chain Lag', prob: '45%', status: 'Warning' },
                { label: 'Power Grid Strain', prob: '8%', status: 'Safe' },
                { label: 'Logistics Conflict', prob: '22%', status: 'Moderate' },
              ].map((point, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-[9px] uppercase tracking-widest font-bold">
                    <span className="text-slate-500">{point.label}</span>
                    <span className={clsx(
                      point.status === 'Safe' ? 'text-neon-green' : 
                      point.status === 'Warning' ? 'text-red-500' : 'text-amber-400'
                    )}>
                      {point.prob}
                    </span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className={clsx(
                      "h-full",
                      point.status === 'Safe' ? 'bg-neon-green' : 
                      point.status === 'Warning' ? 'bg-red-500' : 'bg-amber-400'
                    )} style={{ width: point.prob }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 flex items-center gap-2">
              <Zap size={14} className="text-amber-400" />
              Optimization Insights
            </h3>
            <div className="space-y-2">
              {[
                'Relocate entrance to Sector B for 15% better flow.',
                'Pre-stage supplies at Node 4 to avoid lag.',
                'Deploy 2 additional operators to Logistics Hub.'
              ].map((insight, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-navy-900/50 border border-slate-700/30">
                  <CheckCircle2 size={12} className="text-neon-blue mt-0.5 shrink-0" />
                  <p className="text-[11px] text-slate-300 leading-tight">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-2">Scenario Comparison</h3>
            <p className="text-[11px] text-slate-300 leading-relaxed mb-4">
              The <span className="text-neon-blue font-bold">Balanced</span> scenario offers the highest ROI with manageable risk levels.
            </p>
            <button className="w-full py-2.5 rounded-xl bg-white text-navy-900 text-[10px] font-bold uppercase tracking-widest hover:bg-neon-blue transition-all">
              Apply Balanced Model
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
