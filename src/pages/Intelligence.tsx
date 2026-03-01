import React from 'react';
import { motion } from 'motion/react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Mail, 
  Image as ImageIcon, 
  DollarSign, 
  AlertTriangle,
  Target
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatINR } from '../utils/formatters';

const data = [
  { name: 'Mon', budget: 40000, confidence: 65 },
  { name: 'Tue', budget: 70000, confidence: 68 },
  { name: 'Wed', budget: 120000, confidence: 75 },
  { name: 'Thu', budget: 110000, confidence: 72 },
  { name: 'Fri', budget: 180000, confidence: 85 },
  { name: 'Sat', budget: 220000, confidence: 88 },
  { name: 'Sun', budget: 240000, confidence: 92 },
];

const StatCard = ({ icon: Icon, label, value, subValue, color }: any) => (
  <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-5 relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 blur-2xl ${color}`} />
    <div className="flex items-center gap-4 mb-4">
      <div className={`p-2.5 rounded-xl bg-navy-900 border border-slate-700 ${color.replace('bg-', 'text-')}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{label}</p>
        <h3 className="text-xl font-bold text-white">{value}</h3>
      </div>
    </div>
    <div className="flex items-center gap-1.5">
      <TrendingUp size={12} className="text-neon-green" />
      <span className="text-[10px] text-neon-green font-bold">{subValue}</span>
      <span className="text-[10px] text-slate-500">vs last period</span>
    </div>
  </div>
);

export default function Intelligence() {
  const { missions, activeMissionId } = useStore();
  const activeMission = missions.find(m => m.id === activeMissionId);

  if (!activeMission) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center space-y-4 opacity-50">
          <Target size={48} className="mx-auto" />
          <p className="text-slate-400">No active mission selected for intelligence analysis.</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Mission <span className="text-neon-blue">Intelligence</span></h1>
          <p className="text-sm text-slate-500">Real-time predictive analytics and mission performance metrics.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-xl bg-navy-800 border border-slate-700 flex items-center gap-3">
            <div className="text-right">
              <p className="text-[8px] font-mono text-slate-500 uppercase">AI Confidence</p>
              <p className="text-sm font-bold text-neon-blue">{activeMission.intelligence.confidence}%</p>
            </div>
            <div className="w-12 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${activeMission.intelligence.confidence}%` }}
                className="h-full bg-neon-blue shadow-[0_0_10px_rgba(0,242,255,0.5)]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <StatCard 
          icon={Users} 
          label="Leads Qualified" 
          value={activeMission.intelligence.kpis.leadsQualified} 
          subValue="+12%" 
          color="bg-neon-blue" 
        />
        <StatCard 
          icon={Mail} 
          label="Emails Drafted" 
          value={activeMission.intelligence.kpis.emailsDrafted} 
          subValue="+24%" 
          color="bg-neon-purple" 
        />
        <StatCard 
          icon={ImageIcon} 
          label="Assets Generated" 
          value={activeMission.intelligence.kpis.assetsGenerated} 
          subValue="+8%" 
          color="bg-neon-green" 
        />
        <StatCard 
          icon={DollarSign} 
          label="Sponsorship Prob." 
          value={`${activeMission.intelligence.kpis.sponsorshipProb}%`} 
          subValue="+5%" 
          color="bg-amber-400" 
        />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-200">Budget Utilization & Confidence Trend</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-blue" />
                <span className="text-[10px] text-slate-500 uppercase">Budget</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-purple" />
                <span className="text-[10px] text-slate-500 uppercase">Confidence</span>
              </div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorBudget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#bc13fe" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#bc13fe" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #334155', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                  formatter={(value: number, name: string) => name === 'budget' ? [formatINR(value, false), 'Budget'] : [value, name]}
                />
                <Area type="monotone" dataKey="budget" stroke="#00f2ff" fillOpacity={1} fill="url(#colorBudget)" strokeWidth={2} />
                <Area type="monotone" dataKey="confidence" stroke="#bc13fe" fillOpacity={1} fill="url(#colorConfidence)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-4 bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
          <h3 className="font-bold text-slate-200 mb-6">Risk Assessment</h3>
          <div className="flex-1 space-y-6">
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle size={16} className="text-red-500" />
                <span className="text-xs font-bold text-red-500 uppercase">High Risk Alert</span>
              </div>
              <p className="text-[11px] text-slate-400">Potential budget overrun detected in Designer Agent asset generation cycle.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Timeline Projection</span>
                <span className="text-xs font-bold text-neon-green">ON TRACK</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-neon-green w-[75%]" />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>PHASE 1: RESEARCH</span>
                <span>PHASE 2: WRITING</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-slate-400">Resource Allocation</span>
                <span className="text-xs font-bold text-white">84%</span>
              </div>
              <div className="h-[120px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[{name: 'R', val: 80}, {name: 'W', val: 65}, {name: 'D', val: 90}]}>
                    <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                      {[{name: 'R', val: 80}, {name: 'W', val: 65}, {name: 'D', val: 90}].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#00f2ff' : index === 1 ? '#bc13fe' : '#39ff14'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
