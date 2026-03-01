import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Zap, 
  TrendingUp, 
  Activity, 
  Target, 
  Cpu,
  RefreshCw,
  Globe,
  ChevronRight,
  Clock,
  AlertTriangle,
  BarChart3,
  GitBranch,
  Box
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatCurrency } from '../utils/formatters';
import { clsx } from 'clsx';

// --- Sub-components ---

const StatusMetric = ({ label, value, icon: Icon, color, progress }: any) => (
  <div className="glass-panel p-4 flex-1 min-w-0 flex flex-col justify-between h-24">
    <div className="flex items-center justify-between mb-2">
      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{label}</span>
      <Icon size={14} className={color} />
    </div>
    <div className="space-y-2">
      <div className="text-xl font-black text-white tracking-tight">{value}</div>
      {progress !== undefined && (
        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
          <div className={`h-full ${color.replace('text-', 'bg-')}`} style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  </div>
);

const OperationCard = ({ title, icon: Icon, children, className }: any) => (
  <div className={clsx("glass-panel flex flex-col overflow-hidden", className)}>
    <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-navy-900/30">
      <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 flex items-center gap-2">
        <Icon size={14} className="text-neon-blue" />
        {title}
      </h3>
      <button className="text-slate-500 hover:text-white transition-colors">
        <RefreshCw size={12} />
      </button>
    </div>
    <div className="flex-1 p-4 overflow-auto terminal-scrollbar">
      {children}
    </div>
  </div>
);

// --- Main Dashboard ---

export default function Dashboard() {
  const { 
    activeMissionId,
    missions,
    createMission,
    classifyMission,
    settings
  } = useStore();

  const [inputGoal, setInputGoal] = useState('');
  const [isClassifying, setIsClassifying] = useState(false);
  const activeMission = missions.find(m => m.id === activeMissionId);

  const handleStart = async () => {
    if (!inputGoal) return;
    setIsClassifying(true);
    const category = await classifyMission(inputGoal);
    setIsClassifying(false);
    createMission(inputGoal, category);
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic">Mission <span className="text-neon-blue">Command</span></h1>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.3em] mt-1">Strategic Orchestration Interface</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-800 border border-slate-700">
            <Clock size={14} className="text-slate-500" />
            <span className="text-xs font-mono text-slate-300">{new Date().toLocaleTimeString()}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-800 border border-slate-700">
            <Globe size={14} className="text-neon-blue" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">{settings.language}</span>
          </div>
        </div>
      </div>

      {/* Mission Input Strip */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-2xl blur opacity-25 group-focus-within:opacity-100 transition-opacity" />
        <div className="relative flex items-center gap-4 glass-panel p-2">
          <input 
            type="text"
            value={inputGoal}
            onChange={(e) => setInputGoal(e.target.value)}
            placeholder="Define Mission Objective..."
            className="flex-1 bg-transparent border-none py-3 px-4 text-white placeholder:text-slate-600 focus:outline-none text-sm"
          />
          <button 
            onClick={handleStart}
            disabled={isClassifying || !inputGoal}
            className={clsx(
              "px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2",
              isClassifying ? "bg-slate-700 text-slate-500" : "bg-neon-blue text-navy-900 hover:bg-white"
            )}
          >
            {isClassifying ? <RefreshCw size={14} className="animate-spin" /> : <Target size={14} />}
            {isClassifying ? 'Analyzing' : 'Initiate'}
          </button>
        </div>
      </div>

      {/* Top Row: Mission Status Strip */}
      <div className="flex gap-6">
        <StatusMetric 
          label="Mission Integrity" 
          value={`${activeMission?.intelligence.confidence || 0}%`} 
          icon={Shield} 
          color="text-neon-blue" 
          progress={activeMission?.intelligence.confidence}
        />
        <StatusMetric 
          label="Budget Utilization" 
          value={formatCurrency(activeMission?.budget.total || 0, settings.currency, true)} 
          icon={TrendingUp} 
          color="text-neon-purple" 
          progress={45}
        />
        <StatusMetric 
          label="Timeline Progress" 
          value="Phase 01" 
          icon={Activity} 
          color="text-neon-green" 
          progress={15}
        />
        <StatusMetric 
          label="Risk Level" 
          value={activeMission?.intelligence.risk.toUpperCase() || 'LOW'} 
          icon={AlertTriangle} 
          color="text-amber-400" 
          progress={20}
        />
        <StatusMetric 
          label="AI Confidence" 
          value="High" 
          icon={Cpu} 
          color="text-neon-blue" 
          progress={92}
        />
      </div>

      {/* Center: Primary Operations Area */}
      <div className="grid grid-cols-10 gap-6 h-[calc(100vh-420px)] min-h-[500px]">
        {/* LEFT (70% width) */}
        <div className="col-span-7 grid grid-rows-2 gap-6">
          <div className="grid grid-cols-2 gap-6">
            <OperationCard title="Digital Twin Simulation" icon={Zap}>
              <div className="space-y-4">
                {activeMission?.simulations.map((sim, i) => (
                  <div key={i} className="p-3 rounded-xl bg-navy-900/50 border border-slate-800 flex items-center justify-between group hover:border-neon-blue/30 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-neon-blue">
                        <Activity size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{sim.name} Scenario</p>
                        <p className="text-[10px] text-slate-500 uppercase">{sim.expectedOutcome}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-neon-green">{sim.riskLevel.toUpperCase()}</p>
                      <p className="text-[10px] text-slate-500 font-mono">ROI: 1.8x</p>
                    </div>
                  </div>
                ))}
                {!activeMission?.simulations.length && (
                  <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-2 opacity-50">
                    <RefreshCw size={24} />
                    <p className="text-[10px] uppercase tracking-widest">No Active Simulations</p>
                  </div>
                )}
              </div>
            </OperationCard>
            <OperationCard title="Workflow Visualizer" icon={GitBranch}>
              <div className="flex flex-col items-center justify-center h-full space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-neon-blue/20 border border-neon-blue flex items-center justify-center text-neon-blue">
                    <Target size={18} />
                  </div>
                  <div className="w-8 h-0.5 bg-slate-800" />
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500">
                    <Cpu size={18} />
                  </div>
                  <div className="w-8 h-0.5 bg-slate-800" />
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500">
                    <Shield size={18} />
                  </div>
                </div>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest text-center">Autonomous Handoff Pipeline</p>
              </div>
            </OperationCard>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <OperationCard title="Resource Allocation" icon={Box}>
              <div className="space-y-4">
                {[
                  { label: 'Compute Power', used: 65, color: 'bg-neon-blue' },
                  { label: 'Human Assets', used: 42, color: 'bg-neon-purple' },
                  { label: 'Logistics Nodes', used: 88, color: 'bg-neon-green' }
                ].map((res, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold">
                      <span className="text-slate-400">{res.label}</span>
                      <span className="text-white">{res.used}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className={`h-full ${res.color}`} style={{ width: `${res.used}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </OperationCard>
            <OperationCard title="Mission Timeline" icon={Clock}>
              <div className="space-y-4">
                {[
                  { label: 'Objective Definition', status: 'completed', time: '08:00' },
                  { label: 'Resource Mapping', status: 'active', time: '08:15' },
                  { label: 'Risk Assessment', status: 'pending', time: '09:00' }
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-12 text-[10px] font-mono text-slate-500">{step.time}</div>
                    <div className={clsx(
                      "w-2 h-2 rounded-full",
                      step.status === 'completed' ? "bg-neon-green" :
                      step.status === 'active' ? "bg-neon-blue animate-pulse" : "bg-slate-800"
                    )} />
                    <div className="flex-1 text-xs font-bold text-slate-300">{step.label}</div>
                  </div>
                ))}
              </div>
            </OperationCard>
          </div>
        </div>

        {/* RIGHT (30% width) */}
        <div className="col-span-3 flex flex-col gap-6">
          <OperationCard title="Strategic Insights" icon={BarChart3} className="flex-1">
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-neon-blue/5 border border-neon-blue/20">
                <p className="text-[10px] font-bold text-neon-blue uppercase tracking-widest mb-2">AI Recommendation</p>
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "Increase logistics redundancy in Sector 4 to mitigate potential supply chain failure detected in simulation scenario B."
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Key Performance Indicators</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-navy-900 border border-slate-800">
                    <p className="text-[9px] text-slate-500 uppercase">Efficiency</p>
                    <p className="text-sm font-bold text-white">94%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-navy-900 border border-slate-800">
                    <p className="text-[9px] text-slate-500 uppercase">Stability</p>
                    <p className="text-sm font-bold text-white">88%</p>
                  </div>
                </div>
              </div>
            </div>
          </OperationCard>
          
          <div className="glass-panel p-4 space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <button className="p-2 rounded-lg bg-slate-800 hover:bg-neon-blue hover:text-navy-900 transition-all text-[10px] font-bold uppercase">Export</button>
              <button className="p-2 rounded-lg bg-slate-800 hover:bg-neon-purple hover:text-white transition-all text-[10px] font-bold uppercase">Share</button>
              <button className="p-2 rounded-lg bg-slate-800 hover:bg-red-500 hover:text-white transition-all text-[10px] font-bold uppercase col-span-2">Abort Mission</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
