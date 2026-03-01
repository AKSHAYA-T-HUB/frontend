import React from 'react';
import { motion } from 'motion/react';
import { 
  Target, 
  Search, 
  Shield, 
  Zap, 
  UserCheck, 
  CheckCircle2,
  ArrowRight,
  Globe,
  Cpu,
  FileText
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { clsx } from 'clsx';

const WorkflowNode = ({ icon: Icon, label, status, isActive, isCompleted }: any) => (
  <div className="flex flex-col items-center gap-4 relative z-10">
    <motion.div 
      animate={isActive ? { 
        scale: [1, 1.1, 1],
        boxShadow: ["0 0 0px rgba(0,242,255,0)", "0 0 20px rgba(0,242,255,0.4)", "0 0 0px rgba(0,242,255,0)"]
      } : {}}
      transition={{ repeat: Infinity, duration: 2 }}
      className={clsx(
        "w-16 h-16 rounded-2xl flex items-center justify-center border-2 transition-all duration-500",
        isActive ? "bg-neon-blue/10 border-neon-blue text-neon-blue" : 
        isCompleted ? "bg-neon-green/10 border-neon-green text-neon-green" :
        "bg-slate-800 border-slate-700 text-slate-500"
      )}
    >
      <Icon size={24} />
    </motion.div>
    <div className="text-center">
      <p className={clsx(
        "text-xs font-bold uppercase tracking-widest",
        isActive ? "text-neon-blue" : isCompleted ? "text-neon-green" : "text-slate-500"
      )}>{label}</p>
      <p className="text-[10px] text-slate-600 font-mono mt-1">{status}</p>
    </div>
  </div>
);

const FlowLine = ({ isActive }: { isActive?: boolean }) => (
  <div className="flex-1 h-[2px] bg-slate-800 relative mt-8">
    {isActive && (
      <motion.div 
        initial={{ left: "-10%" }}
        animate={{ left: "110%" }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        className="absolute top-1/2 -translate-y-1/2 w-8 h-[2px] bg-gradient-to-r from-transparent via-neon-blue to-transparent"
      />
    )}
  </div>
);

export default function Workflow() {
  const { activeMissionId, missions, pendingApprovals } = useStore();
  const activeMission = missions.find(m => m.id === activeMissionId);

  const nodes = [
    { 
      id: 'goal', 
      icon: Target, 
      label: 'Mission Goal', 
      status: activeMission ? 'DEFINED' : 'AWAITING', 
      isCompleted: !!activeMission 
    },
    { 
      id: 'taxonomy', 
      icon: Globe, 
      label: 'Taxonomy', 
      status: activeMission ? 'CLASSIFIED' : 'IDLE', 
      isActive: false,
      isCompleted: !!activeMission
    },
    { 
      id: 'orchestration', 
      icon: Cpu, 
      label: 'Orchestration', 
      status: activeMission ? 'ACTIVE' : 'IDLE', 
      isActive: !!activeMission,
      isCompleted: false
    },
    { 
      id: 'simulation', 
      icon: Zap, 
      label: 'Digital Twin', 
      status: activeMission?.simulations.length ? 'RUNNING' : 'IDLE', 
      isActive: activeMission?.simulations.length ? true : false,
      isCompleted: false
    },
    { 
      id: 'governance', 
      icon: Shield, 
      label: 'Governance', 
      status: pendingApprovals.length > 0 ? 'REVIEW' : 'VERIFIED', 
      isActive: pendingApprovals.length > 0,
      isCompleted: activeMission && pendingApprovals.length === 0
    },
    { 
      id: 'execution', 
      icon: CheckCircle2, 
      label: 'Execution', 
      status: 'READY', 
      isActive: false,
      isCompleted: false
    },
  ];

  return (
    <div className="p-8 space-y-12">
      <div>
        <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Mission <span className="text-neon-blue">Workflow</span></h1>
        <p className="text-sm text-slate-500">Visualizing the autonomous orchestration pipeline from goal definition to execution.</p>
      </div>

      <div className="bg-navy-800/30 border border-slate-800 rounded-3xl p-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        
        <div className="flex items-start justify-between relative">
          {nodes.map((node, index) => (
            <React.Fragment key={node.id}>
              <WorkflowNode {...node} />
              {index < nodes.length - 1 && (
                <FlowLine isActive={node.isActive || node.isCompleted} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-3 gap-8">
          <div className="bg-navy-900/50 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3 text-neon-blue">
              <ArrowRight size={18} />
              <h3 className="font-bold text-sm uppercase tracking-widest">Autonomous Logic</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The Orchestration Engine automatically maps mission goals to the Global Taxonomy, selecting the most relevant sector modules and risk models.
            </p>
          </div>

          <div className="bg-navy-900/50 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3 text-neon-purple">
              <ArrowRight size={18} />
              <h3 className="font-bold text-sm uppercase tracking-widest">Digital Twin Loop</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Simulations run continuously in the background, identifying potential failure points in logistics and resource allocation before they occur.
            </p>
          </div>

          <div className="bg-navy-900/50 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3 text-neon-green">
              <ArrowRight size={18} />
              <h3 className="font-bold text-sm uppercase tracking-widest">Governance Guardrails</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every autonomous decision is passed through the Governance Layer for human oversight or automated compliance verification based on regional laws.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
