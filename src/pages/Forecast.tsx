import React from 'react';
import { motion } from 'motion/react';
import { 
  LineChart, 
  TrendingUp, 
  Target, 
  Zap, 
  Users, 
  Star,
  ArrowUpRight,
  Activity
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart as ReLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';

const data = [
  { name: 'W-4', actual: 400, predicted: 420 },
  { name: 'W-3', actual: 600, predicted: 580 },
  { name: 'W-2', actual: 950, predicted: 900 },
  { name: 'W-1', actual: 1400, predicted: 1350 },
  { name: 'Now', actual: 2100, predicted: 2050 },
  { name: 'E-3', predicted: 2800 },
  { name: 'E-2', predicted: 3600 },
  { name: 'E-1', predicted: 4500 },
];

export default function Forecast() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Success <span className="text-neon-blue">Forecast</span></h1>
          <p className="text-sm text-slate-500">Predictive modeling for event attendance and ROI.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-xl bg-navy-800 border border-slate-700 flex items-center gap-3">
            <Activity size={16} className="text-neon-blue" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Model: V4.2-PRO</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Predicted Attendance</span>
            <Users size={16} className="text-neon-blue" />
          </div>
          <h2 className="text-3xl font-black text-white">4,500+</h2>
          <div className="flex items-center gap-2 text-[10px] text-neon-green">
            <ArrowUpRight size={12} />
            <span className="font-bold">92% Confidence</span>
          </div>
        </div>

        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Sponsorship ROI</span>
            <TrendingUp size={16} className="text-neon-purple" />
          </div>
          <h2 className="text-3xl font-black text-white">3.8x</h2>
          <div className="flex items-center gap-2 text-[10px] text-neon-purple">
            <Zap size={12} />
            <span className="font-bold">High Impact</span>
          </div>
        </div>

        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Social Reach</span>
            <Star size={16} className="text-neon-green" />
          </div>
          <h2 className="text-3xl font-black text-white">1.2M</h2>
          <div className="flex items-center gap-2 text-[10px] text-slate-500">
            <span className="font-bold">Estimated Impressions</span>
          </div>
        </div>

        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Success Probability</span>
            <Target size={16} className="text-amber-400" />
          </div>
          <h2 className="text-3xl font-black text-white">88%</h2>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-2">
            <div className="h-full bg-amber-400" style={{ width: '88%' }} />
          </div>
        </div>
      </div>

      <div className="bg-navy-800/50 border border-slate-700/50 rounded-3xl p-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-bold text-slate-200">Registration Growth Projection</h3>
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-[2px] bg-neon-blue" />
              <span className="text-[10px] text-slate-500 uppercase">Actual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-[2px] bg-slate-700 border-t border-dashed border-slate-400" />
              <span className="text-[10px] text-slate-500 uppercase">Predicted</span>
            </div>
          </div>
        </div>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <ReLineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111827', border: '1px solid #334155', borderRadius: '12px' }}
                itemStyle={{ fontSize: '12px' }}
              />
              <Line type="monotone" dataKey="actual" stroke="#00f2ff" strokeWidth={3} dot={{ r: 4, fill: '#00f2ff' }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="predicted" stroke="#64748b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </ReLineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
