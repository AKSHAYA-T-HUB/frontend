import React from 'react';
import { motion } from 'motion/react';
import { 
  Truck, 
  MapPin, 
  Package, 
  Shield, 
  Clock, 
  AlertTriangle,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { clsx } from 'clsx';

export default function Logistics() {
  const shipments = [
    { id: 'SHP-001', item: 'AV Equipment', origin: 'Mumbai', status: 'In Transit', eta: '14:00 Today' },
    { id: 'SHP-002', item: 'Event Merchandise', origin: 'Delhi', status: 'Delayed', eta: 'Tomorrow' },
    { id: 'SHP-003', item: 'Sponsor Banners', origin: 'Bangalore', status: 'Delivered', eta: 'Arrived' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Logistics <span className="text-neon-blue">Planner</span></h1>
          <p className="text-sm text-slate-500">Supply chain orchestration and venue management.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-xl bg-navy-800 border border-slate-700 flex items-center gap-3">
            <Shield size={16} className="text-neon-green" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Insurance: Active</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-7 space-y-6">
          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-6">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <Truck size={18} className="text-neon-blue" />
              Active Shipments
            </h3>
            <div className="space-y-4">
              {shipments.map((shp) => (
                <div key={shp.id} className="p-4 rounded-xl bg-navy-900/50 border border-slate-700/50 flex items-center justify-between group hover:border-neon-blue/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className={clsx(
                      "w-10 h-10 rounded-xl flex items-center justify-center border",
                      shp.status === 'Delivered' ? "bg-neon-green/10 border-neon-green/20 text-neon-green" :
                      shp.status === 'Delayed' ? "bg-red-500/10 border-red-500/20 text-red-500" :
                      "bg-neon-blue/10 border-neon-blue/20 text-neon-blue"
                    )}>
                      <Package size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">{shp.item}</h4>
                      <p className="text-[10px] text-slate-500 uppercase font-mono">{shp.id} • From {shp.origin}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-[10px] font-mono text-slate-500 uppercase">ETA</p>
                      <p className={clsx(
                        "text-xs font-bold",
                        shp.status === 'Delayed' ? "text-red-500" : "text-slate-300"
                      )}>{shp.eta}</p>
                    </div>
                    <div className={clsx(
                      "px-2 py-1 rounded text-[10px] font-bold uppercase",
                      shp.status === 'Delivered' ? "bg-neon-green/10 text-neon-green" :
                      shp.status === 'Delayed' ? "bg-red-500/10 text-red-500" :
                      "bg-neon-blue/10 text-neon-blue"
                    )}>
                      {shp.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <MapPin size={18} className="text-neon-purple" />
              Venue Layout Status
            </h3>
            <div className="aspect-video rounded-xl bg-navy-900 border border-slate-700/50 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/blueprint/800/450')] bg-cover" />
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-navy-800/80 backdrop-blur-md flex items-center justify-center border border-slate-700 text-neon-blue">
                  <ExternalLink size={20} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">Open Interactive Map</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-5 space-y-6">
          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-6">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-neon-green" />
              Inventory Checklist
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Stage Lighting Kit', status: 'Verified', qty: '12 Units' },
                { label: 'Registration Badges', status: 'Pending', qty: '5000 Units' },
                { label: 'Sponsor Gift Bags', status: 'In Progress', qty: '250 Units' },
                { label: 'Security Radios', status: 'Verified', qty: '20 Units' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-navy-900/50 border border-slate-700/30">
                  <div className="flex items-center gap-3">
                    <div className={clsx(
                      "w-2 h-2 rounded-full",
                      item.status === 'Verified' ? "bg-neon-green" :
                      item.status === 'Pending' ? "bg-slate-700" : "bg-neon-blue"
                    )} />
                    <div>
                      <p className="text-xs font-bold text-slate-200">{item.label}</p>
                      <p className="text-[10px] text-slate-500 uppercase">{item.qty}</p>
                    </div>
                  </div>
                  <span className={clsx(
                    "text-[10px] font-bold uppercase",
                    item.status === 'Verified' ? "text-neon-green" : "text-slate-500"
                  )}>{item.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <AlertTriangle size={18} className="text-amber-400" />
              Logistics Risk
            </h3>
            <div className="p-4 rounded-xl bg-amber-400/10 border border-amber-400/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-amber-400 uppercase">Traffic Advisory</span>
                <Clock size={12} className="text-amber-400" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">Heavy traffic predicted near Pragati Maidan on Dec 05 due to local festival. Re-routing recommended for vendor vehicles.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
