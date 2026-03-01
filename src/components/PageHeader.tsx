import React from 'react';
import { Clock, Globe } from 'lucide-react';
import { useStore } from '../store/useStore';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
}

export const PageHeader = ({ title, subtitle, actions }: PageHeaderProps) => {
  const { settings } = useStore();

  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic leading-none">
          {title.split(' ').map((word, i) => (
            <span key={i} className={i === 1 ? 'text-neon-blue' : ''}>
              {word}{' '}
            </span>
          ))}
        </h1>
        <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.3em] mt-2">{subtitle}</p>
      </div>
      <div className="flex items-center gap-4">
        {actions}
        <div className="h-8 w-[1px] bg-slate-800 mx-2" />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-800 border border-slate-700">
          <Clock size={14} className="text-slate-500" />
          <span className="text-xs font-mono text-slate-300">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-800 border border-slate-700">
          <Globe size={14} className="text-neon-blue" />
          <span className="text-xs font-bold text-white uppercase tracking-widest">{settings.language}</span>
        </div>
      </div>
    </div>
  );
};
