import React from 'react';
import { motion } from 'motion/react';
import { 
  IndianRupee, 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  Wallet, 
  ArrowUpRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatCurrency } from '../utils/formatters';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Cell 
} from 'recharts';

const data = [
  { name: 'Marketing', budget: 150000, spent: 45000 },
  { name: 'Logistics', budget: 200000, spent: 120000 },
  { name: 'Venue', budget: 300000, spent: 280000 },
  { name: 'Tech', budget: 100000, spent: 20000 },
  { name: 'Misc', budget: 50000, spent: 15000 },
];

export default function Finance() {
  const { missions, activeMissionId, settings } = useStore();
  const activeMission = missions.find(m => m.id === activeMissionId);
  const useShorthand = settings.useShorthandCurrency;

  if (!activeMission) return <div className="p-8 text-slate-500">No active mission.</div>;

  const totalBudget = activeMission.budget.total;
  const usedBudget = activeMission.budget.used || 480000; // Mocking for demo
  const fundingGap = totalBudget - usedBudget;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Financial <span className="text-neon-blue">Command</span></h1>
          <p className="text-sm text-slate-500">Global event governance and budget orchestration.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-xl bg-navy-800 border border-slate-700 flex items-center gap-3">
            <ShieldCheck size={16} className="text-neon-green" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Audit Status: Verified</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Total Budget ({settings.currency})</span>
            <Wallet size={16} className="text-neon-blue" />
          </div>
          <h2 className="text-2xl font-bold text-white">{formatCurrency(totalBudget, settings.currency, useShorthand)}</h2>
          <div className="flex items-center gap-2 text-[10px] text-slate-500">
            <TrendingUp size={12} className="text-neon-green" />
            <span className="text-neon-green font-bold">+15%</span> from last year
          </div>
        </div>

        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Current Cost</span>
            <TrendingUp size={16} className="text-neon-purple" />
          </div>
          <h2 className="text-2xl font-bold text-white">{formatCurrency(usedBudget, settings.currency, useShorthand)}</h2>
          <div className="flex items-center gap-2 text-[10px] text-slate-500">
            <div className="w-full h-1 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-neon-purple" style={{ width: '85%' }} />
            </div>
          </div>
        </div>

        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Funding Gap</span>
            <AlertCircle size={16} className="text-amber-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">{formatCurrency(fundingGap, settings.currency, useShorthand)}</h2>
          <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">Action Required</p>
        </div>

        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Sponsorship Amount</span>
            <ArrowUpRight size={16} className="text-neon-green" />
          </div>
          <h2 className="text-2xl font-bold text-white">{formatCurrency(1250000, settings.currency, useShorthand)}</h2>
          <p className="text-[10px] text-neon-green font-bold uppercase tracking-widest">Target: {formatCurrency(1500000, settings.currency, true)}</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6">
          <h3 className="font-bold text-slate-200 mb-8">Departmental Allocation (Lakhs)</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val/1000}K`} />
                <Tooltip 
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #334155', borderRadius: '12px' }}
                  formatter={(value: number) => formatCurrency(value, settings.currency, false)}
                />
                <Bar dataKey="budget" fill="#1e293b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="spent" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.spent > entry.budget * 0.8 ? '#bc13fe' : '#00f2ff'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-4 bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6">
          <h3 className="font-bold text-slate-200 mb-6">Recent Transactions</h3>
          <div className="space-y-4">
            {[
              { desc: 'Venue Advance (Pragati Maidan)', amt: 150000, status: 'Completed' },
              { desc: 'Marketing - Instagram Ads', amt: 25000, status: 'Pending' },
              { desc: 'Tech - Cloud Infrastructure', amt: 12000, status: 'Completed' },
              { desc: 'Catering Deposit', amt: 50000, status: 'Completed' },
            ].map((tx, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-navy-900/50 border border-slate-700/30">
                <div>
                  <p className="text-xs font-bold text-slate-200">{tx.desc}</p>
                  <p className="text-[10px] text-slate-500">{tx.status}</p>
                </div>
                <span className="text-xs font-mono font-bold text-white">{formatCurrency(tx.amt, settings.currency, useShorthand)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
