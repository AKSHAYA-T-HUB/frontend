import React from 'react';
import { motion } from 'motion/react';
import { 
  FileBarChart, 
  Download, 
  FileText, 
  Share2, 
  Search,
  Filter,
  ChevronRight,
  Database
} from 'lucide-react';

export default function Reports() {
  const reports = [
    { name: 'Financial Audit Q4', type: 'PDF', size: '2.4 MB', date: 'Oct 20, 2025' },
    { name: 'Sponsorship Pipeline Analysis', type: 'XLSX', size: '1.1 MB', date: 'Oct 18, 2025' },
    { name: 'Logistics Supply Chain Map', type: 'PDF', size: '4.8 MB', date: 'Oct 15, 2025' },
    { name: 'AI Decision Log - Mission Alpha', type: 'JSON', size: '850 KB', date: 'Oct 12, 2025' },
    { name: 'Attendee Engagement Forecast', type: 'PDF', size: '3.2 MB', date: 'Oct 10, 2025' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Reports <span className="text-neon-blue">& Export</span></h1>
          <p className="text-sm text-slate-500">Governance documentation and data export center.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-blue text-navy-900 font-bold text-xs hover:scale-105 transition-all">
            <Database size={16} />
            Sync with Cloud
          </button>
        </div>
      </div>

      <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h3 className="font-bold text-slate-200">Generated Reports</h3>
            <div className="flex gap-2">
              {['All', 'Financial', 'Logistics', 'AI Logs'].map(f => (
                <button key={f} className="px-3 py-1 rounded-lg bg-navy-900 border border-slate-700 text-[10px] font-bold text-slate-500 hover:text-white transition-all">
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input type="text" placeholder="Search Documents..." className="bg-navy-900 border border-slate-700 rounded-lg py-1.5 pl-9 pr-4 text-xs text-slate-300 focus:outline-none focus:border-neon-blue" />
            </div>
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-800">
          {reports.map((report, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-800/30 transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-navy-900 border border-slate-700 flex items-center justify-center text-slate-500 group-hover:text-neon-blue transition-colors">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-200">{report.name}</h4>
                  <p className="text-[10px] text-slate-500 uppercase font-mono">{report.type} • {report.size} • {report.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-neon-blue transition-colors">
                  <Download size={16} />
                </button>
                <button className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-neon-purple transition-colors">
                  <Share2 size={16} />
                </button>
                <button className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-slate-200 flex items-center gap-2">
            <FileBarChart size={18} className="text-neon-blue" />
            Auto-Report Schedule
          </h3>
          <p className="text-xs text-slate-500">Weekly governance summaries are automatically generated every Monday at 09:00 IST.</p>
          <button className="w-full py-2 rounded-xl bg-slate-800 border border-slate-700 text-[10px] font-bold uppercase hover:bg-slate-700 transition-all">
            Configure Schedule
          </button>
        </div>
        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-slate-200 flex items-center gap-2">
            <Share2 size={18} className="text-neon-purple" />
            External Integration
          </h3>
          <p className="text-xs text-slate-500">Connect with Tally, SAP, or Google Drive for seamless financial and document sync.</p>
          <button className="w-full py-2 rounded-xl bg-slate-800 border border-slate-700 text-[10px] font-bold uppercase hover:bg-slate-700 transition-all">
            Manage Integrations
          </button>
        </div>
        <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-slate-200 flex items-center gap-2">
            <Database size={18} className="text-neon-green" />
            Data Retention
          </h3>
          <p className="text-xs text-slate-500">Mission data is encrypted and stored for 7 years in compliance with audit laws.</p>
          <div className="flex items-center gap-2">
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-neon-green" style={{ width: '45%' }} />
            </div>
            <span className="text-[10px] font-bold text-slate-500">45%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
