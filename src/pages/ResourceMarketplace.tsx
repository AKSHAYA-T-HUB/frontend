import React from 'react';
import { motion } from 'motion/react';
import { 
  ShoppingBag, 
  Star, 
  ShieldCheck, 
  TrendingUp, 
  Search, 
  Filter, 
  MessageSquare, 
  Zap,
  AlertCircle
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { PageHeader } from '../components/PageHeader';
import { clsx } from 'clsx';

const mockVendors = [
  { id: 'v1', name: 'Global Logistics Corp', category: 'Logistics', rating: 4.9, riskScore: 12, compatibility: 95, availability: true, insight: 'Highly reliable for international summits.' },
  { id: 'v2', name: 'SecureGuard Systems', category: 'Security', rating: 4.7, riskScore: 8, compatibility: 88, availability: true, insight: 'Expertise in high-profile diplomatic events.' },
  { id: 'v3', name: 'EcoCater Solutions', category: 'Catering', rating: 4.5, riskScore: 15, compatibility: 92, availability: false, insight: 'Best for sustainability-focused missions.' },
  { id: 'v4', name: 'TechFlow Infrastructure', category: 'IT & Digital', rating: 4.8, riskScore: 5, compatibility: 98, availability: true, insight: 'Low technical risk, high redundancy.' },
];

export default function ResourceMarketplace() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 space-y-6 max-w-[1600px] mx-auto"
    >
      <PageHeader 
        title="Resource Marketplace" 
        subtitle="AI-Driven Vendor Matching"
        actions={
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="pl-9 pr-4 py-1.5 rounded-lg bg-navy-800 border border-slate-700 text-[11px] text-white focus:border-neon-blue outline-none transition-all w-48"
              />
            </div>
            <button className="p-1.5 rounded-lg bg-navy-800 border border-slate-700 text-slate-400 hover:text-white">
              <Filter size={16} />
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-9 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {mockVendors.map((vendor) => (
              <div key={vendor.id} className="glass-panel p-6 hover:border-neon-blue/30 transition-all group">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-neon-blue">
                      <ShoppingBag size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white tracking-tight">{vendor.name}</h3>
                      <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">{vendor.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 text-amber-400 text-[9px] font-bold">
                    <Star size={10} fill="currentColor" />
                    {vendor.rating}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: 'Risk Score', value: `${vendor.riskScore}%`, color: vendor.riskScore < 10 ? 'text-neon-green' : 'text-amber-400' },
                    { label: 'Compatibility', value: `${vendor.compatibility}%`, color: 'text-neon-blue' },
                    { label: 'Status', value: vendor.availability ? 'Available' : 'Booked', color: vendor.availability ? 'text-neon-green' : 'text-red-500' }
                  ].map((stat, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-[8px] text-slate-500 uppercase font-bold">{stat.label}</p>
                      <p className={clsx("text-[11px] font-bold", stat.color)}>{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-navy-900/50 border border-slate-700/30 mb-6">
                  <div className="flex items-center gap-2 mb-1 text-amber-400">
                    <Zap size={12} />
                    <span className="text-[8px] font-bold uppercase tracking-widest">AI Negotiation Insight</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed italic">"{vendor.insight}"</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <button className="flex items-center gap-2 text-[9px] font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-colors">
                    <MessageSquare size={14} />
                    Contact
                  </button>
                  <button className="px-4 py-2 rounded-lg bg-neon-blue text-navy-900 text-[9px] font-bold uppercase tracking-widest hover:bg-white transition-all">
                    Allocate Resource
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-3 space-y-6">
          <div className="glass-panel p-6 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 flex items-center gap-2">
              <ShieldCheck size={14} className="text-neon-blue" />
              Governance Check
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Vendor Vetting', status: 'Passed' },
                { label: 'Budget Alignment', status: 'Passed' },
                { label: 'Contract Compliance', status: 'Warning' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">{item.label}</span>
                  <span className={clsx(
                    "text-[9px] font-bold uppercase tracking-widest",
                    item.status === 'Passed' ? 'text-neon-green' : 'text-amber-400'
                  )}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 flex items-center gap-2">
              <TrendingUp size={14} className="text-neon-purple" />
              Market Trends
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Logistics Costs', value: '+5.2%', icon: TrendingUp, color: 'text-red-500' },
                { label: 'Security Availability', value: '-12%', icon: AlertCircle, color: 'text-amber-400' }
              ].map((trend, i) => (
                <div key={i} className="p-3 rounded-xl bg-navy-900/50 border border-slate-700/30">
                  <p className="text-[9px] text-slate-500 uppercase mb-1 font-bold tracking-widest">{trend.label}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{trend.value}</span>
                    <trend.icon size={12} className={trend.color} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
