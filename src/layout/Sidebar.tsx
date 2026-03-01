import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  GitBranch, 
  Database, 
  PlusCircle,
  IndianRupee,
  Users2,
  Globe,
  Zap,
  Shield,
  Package,
  FileText,
  ShoppingBag,
  Leaf,
  Settings,
  ChevronLeft,
  Menu
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { clsx } from 'clsx';

export const Sidebar = () => {
  const { 
    missions, 
    activeMissionId, 
    createMission 
  } = useStore();

  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/simulation', icon: Zap, label: 'Simulation' },
    { to: '/workflow', icon: GitBranch, label: 'Workflow' },
    { to: '/marketplace', icon: ShoppingBag, label: 'Marketplace' },
    { to: '/docs', icon: FileText, label: 'Documentation' },
    { to: '/governance', icon: Shield, label: 'Governance' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  const secondaryItems = [
    { to: '/taxonomy', icon: Globe, label: 'Taxonomy' },
    { to: '/impact', icon: Leaf, label: 'Impact Tracker' },
    { to: '/memory', icon: Database, label: 'Memory' },
  ];

  return (
    <aside 
      className={clsx(
        "border-r border-slate-800 bg-navy-900 flex flex-col h-screen sticky top-0 z-40 transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-[280px]"
      )}
    >
      {/* Header / Branding */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 bg-neon-blue rounded-lg flex items-center justify-center text-navy-900 shadow-[0_0_15px_rgba(0,242,255,0.3)] shrink-0">
            <Shield size={20} />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-black tracking-tighter text-white uppercase italic text-sm leading-none">Universal</span>
              <span className="font-black tracking-tighter text-neon-blue uppercase italic text-[10px] leading-none">Orchestration OS</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4 space-y-8 overflow-y-auto terminal-scrollbar">
        <div className="space-y-1">
          {!isCollapsed && (
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] px-3 mb-4">Command</div>
          )}
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative",
                isActive 
                  ? "bg-neon-blue/10 text-neon-blue border border-neon-blue/20" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
              )}
              title={isCollapsed ? item.label : ''}
            >
              {({ isActive }) => (
                <>
                  <item.icon size={20} className="shrink-0" />
                  {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                  {isActive && !isCollapsed && (
                    <div className="absolute right-3 w-1 h-1 rounded-full bg-neon-blue shadow-[0_0_8px_rgba(0,242,255,1)]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="space-y-1">
          {!isCollapsed && (
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] px-3 mb-4">Intelligence</div>
          )}
          {secondaryItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative",
                isActive 
                  ? "bg-neon-purple/10 text-neon-purple border border-neon-purple/20" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
              )}
              title={isCollapsed ? item.label : ''}
            >
              <item.icon size={20} className="shrink-0" />
              {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
            </NavLink>
          ))}
        </div>

        {/* Mission History Section */}
        {!isCollapsed && (
          <div className="pt-4">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] px-3 mb-4">Active Missions</div>
            <div className="space-y-1">
              {missions.slice(0, 3).map((mission) => (
                <button
                  key={mission.id}
                  className={clsx(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all text-left",
                    activeMissionId === mission.id 
                      ? "text-neon-blue bg-neon-blue/5" 
                      : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/30"
                  )}
                >
                  <div className={clsx(
                    "w-1.5 h-1.5 rounded-full shrink-0",
                    mission.status === 'active' ? "bg-neon-blue shadow-[0_0_5px_rgba(0,242,255,0.5)]" : "bg-slate-700"
                  )} />
                  <span className="truncate">{mission.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Footer / Actions */}
      <div className="p-4 border-t border-slate-800 space-y-4">
        {!isCollapsed && (
          <button 
            onClick={() => createMission('New Strategic Mission')}
            className="w-full flex items-center justify-center gap-2 bg-neon-blue text-navy-900 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(0,242,255,0.2)]"
          >
            <PlusCircle size={16} />
            New Mission
          </button>
        )}
        
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center py-2 text-slate-500 hover:text-white transition-colors"
        >
          {isCollapsed ? <Menu size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
    </aside>
  );
};
