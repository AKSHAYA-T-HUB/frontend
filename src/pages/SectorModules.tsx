import React from 'react';
import { motion } from 'motion/react';
import { 
  Package, 
  Heart, 
  Stethoscope, 
  Building2, 
  Shield, 
  Rocket, 
  Sprout, 
  Church, 
  Trophy, 
  CheckCircle2, 
  Lock,
  Download
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { PageHeader } from '../components/PageHeader';
import { clsx } from 'clsx';

const modules = [
  { id: 'm1', name: 'Wedding & Family Pack', icon: Heart, color: 'text-pink-500', bg: 'bg-pink-500/10' },
  { id: 'm2', name: 'Healthcare Camp Pack', icon: Stethoscope, color: 'text-red-500', bg: 'bg-red-500/10' },
  { id: 'm3', name: 'Government Summit Pack', icon: Building2, color: 'text-neon-blue', bg: 'bg-neon-blue/10' },
  { id: 'm4', name: 'Military Ceremony Pack', icon: Shield, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { id: 'm5', name: 'Startup Launch Pack', icon: Rocket, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  { id: 'm6', name: 'Agricultural Mission Pack', icon: Sprout, color: 'text-neon-green', bg: 'bg-neon-green/10' },
  { id: 'm7', name: 'Religious Event Pack', icon: Church, color: 'text-neon-purple', bg: 'bg-neon-purple/10' },
  { id: 'm8', name: 'Sports Tournament Pack', icon: Trophy, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { id: 'm9', name: 'Space Mission Planning', icon: Rocket, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
];

export default function SectorModules() {
  const { activeModules, toggleModule } = useStore();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 space-y-6 max-w-[1600px] mx-auto"
    >
      <PageHeader 
        title="Sector Modules" 
        subtitle="Plug-and-Play Intelligence Packs"
        actions={
          <div className="flex items-center gap-3 px-4 py-1.5 rounded-lg bg-navy-800 border border-slate-700">
            <Package size={14} className="text-neon-blue" />
            <span className="text-[10px] font-bold text-white uppercase tracking-widest">{activeModules.length} Modules Active</span>
          </div>
        }
      />

      <div className="grid grid-cols-3 gap-4">
        {modules.map((module) => {
          const isActive = activeModules.includes(module.id);
          const Icon = module.icon;

          return (
            <div 
              key={module.id}
              className={clsx(
                "relative group glass-panel transition-all duration-300 overflow-hidden",
                isActive ? "border-neon-blue/50 bg-navy-800/60" : "hover:border-slate-600"
              )}
            >
              <div className="p-6 space-y-6">
                <div className="flex items-start justify-between">
                  <div className={clsx("w-10 h-10 rounded-xl flex items-center justify-center", module.bg, module.color)}>
                    <Icon size={20} />
                  </div>
                  {isActive ? (
                    <div className="flex items-center gap-1 text-[9px] font-bold text-neon-blue uppercase tracking-widest">
                      <CheckCircle2 size={10} />
                      Active
                    </div>
                  ) : (
                    <Lock size={12} className="text-slate-600" />
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white mb-1 tracking-tight">{module.name}</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Includes specialized templates, legal constraints, KPIs, and risk models for {module.name.toLowerCase()}.
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-800">
                  <div className="flex -space-x-1.5">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-5 h-5 rounded-full bg-slate-800 border-2 border-navy-900 flex items-center justify-center">
                        <div className="w-0.5 h-0.5 rounded-full bg-slate-600" />
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => toggleModule(module.id)}
                    className={clsx(
                      "px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest transition-all",
                      isActive 
                        ? 'bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white' 
                        : 'bg-neon-blue/10 text-neon-blue hover:bg-neon-blue hover:text-navy-900'
                    )}
                  >
                    {isActive ? 'Unload' : 'Load Module'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-panel p-6 flex items-center justify-between bg-navy-900/30">
        <div className="flex items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-slate-500">
            <Download size={24} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-tight">Custom Module Development</h3>
            <p className="text-[11px] text-slate-500">Design and deploy your own sector-specific intelligence packs using our SDK.</p>
          </div>
        </div>
        <button className="px-6 py-2 rounded-xl bg-white text-navy-900 text-xs font-bold uppercase tracking-widest hover:bg-neon-blue transition-all">
          Open SDK
        </button>
      </div>
    </motion.div>
  );
}
