import React from 'react';
import { motion } from 'motion/react';
import { 
  Users2, 
  Target, 
  TrendingUp, 
  Search, 
  Filter, 
  Download,
  ExternalLink,
  MessageSquare,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatINR } from '../utils/formatters';
import { clsx } from 'clsx';

export default function Sponsors() {
  const { settings } = useStore();
  const useShorthand = settings.useShorthandCurrency;

  const sponsors = [
    { name: 'Reliance Industries', sector: 'Energy', potential: 5000000, status: 'Negotiating', score: 95 },
    { name: 'Tata Consultancy Services', sector: 'Tech', potential: 2500000, status: 'Verified', score: 88 },
    { name: 'HDFC Bank', sector: 'Finance', potential: 1500000, status: 'Contacted', score: 72 },
    { name: 'Zomato', sector: 'FoodTech', potential: 500000, status: 'Scraping', score: 65 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Sponsor <span className="text-neon-blue">Intelligence</span></h1>
          <p className="text-sm text-slate-500">AI-driven lead scoring and sponsorship pipeline management.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-blue text-navy-900 font-bold text-xs hover:scale-105 transition-all">
            <Download size={16} />
            Export Pipeline
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 flex items-center gap-6">
          <div className="w-12 h-12 bg-neon-blue/20 rounded-2xl flex items-center justify-center text-neon-blue">
            <Target size={24} />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Pipeline Value</p>
            <h3 className="text-xl font-bold text-white">{formatINR(9500000, useShorthand)}</h3>
          </div>
        </div>
        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 flex items-center gap-6">
          <div className="w-12 h-12 bg-neon-purple/20 rounded-2xl flex items-center justify-center text-neon-purple">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Conversion Rate</p>
            <h3 className="text-xl font-bold text-white">24.5%</h3>
          </div>
        </div>
        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 flex items-center gap-6">
          <div className="w-12 h-12 bg-neon-green/20 rounded-2xl flex items-center justify-center text-neon-green">
            <Users2 size={24} />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Active Leads</p>
            <h3 className="text-xl font-bold text-white">42</h3>
          </div>
        </div>
      </div>

      <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-slate-200">Sponsorship Pipeline</h3>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input type="text" placeholder="Filter Sponsors..." className="bg-navy-900 border border-slate-700 rounded-lg py-1.5 pl-9 pr-4 text-xs text-slate-300 focus:outline-none focus:border-neon-blue" />
            </div>
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-navy-900/50 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                <th className="px-6 py-4 font-medium">Sponsor Name</th>
                <th className="px-6 py-4 font-medium">Sector</th>
                <th className="px-6 py-4 font-medium">Potential (INR)</th>
                <th className="px-6 py-4 font-medium">AI Score</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {sponsors.map((sponsor, i) => (
                <tr key={i} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                        {sponsor.name[0]}
                      </div>
                      <span className="text-sm font-bold text-slate-200">{sponsor.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-400">{sponsor.sector}</td>
                  <td className="px-6 py-4 text-xs font-mono font-bold text-white">{formatINR(sponsor.potential, useShorthand)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden max-w-[60px]">
                        <div className="h-full bg-neon-blue" style={{ width: `${sponsor.score}%` }} />
                      </div>
                      <span className="text-[10px] font-bold text-neon-blue">{sponsor.score}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={clsx(
                      "px-2 py-1 rounded text-[10px] font-bold uppercase",
                      sponsor.status === 'Verified' ? "bg-neon-green/10 text-neon-green" :
                      sponsor.status === 'Negotiating' ? "bg-neon-purple/10 text-neon-purple" :
                      "bg-slate-800 text-slate-500"
                    )}>
                      {sponsor.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-neon-blue transition-colors">
                        <MessageSquare size={14} />
                      </button>
                      <button className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-neon-green transition-colors">
                        <CheckCircle2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
