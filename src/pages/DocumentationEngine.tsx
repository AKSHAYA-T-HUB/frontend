import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Printer, Share2, Eye, CheckCircle2, Loader2, FileCheck, FileWarning } from 'lucide-react';
import { useStore } from '../store/useStore';
import { PageHeader } from '../components/PageHeader';
import { clsx } from 'clsx';

const docTypes = [
  { id: 'proposal', name: 'Mission Proposal', desc: 'Comprehensive strategy and budget overview.' },
  { id: 'letter', name: 'Gov Approval Letter', desc: 'Formal request for regulatory clearance.' },
  { id: 'deck', name: 'Sponsorship Deck', desc: 'Visual presentation for funding partners.' },
  { id: 'report', name: 'Risk Assessment', desc: 'Detailed analysis of operational threats.' },
];

export default function DocumentationEngine() {
  const { activeMissionId, missions, generateDocument } = useStore();
  const [generating, setGenerating] = useState<string | null>(null);
  
  const activeMission = missions.find(m => m.id === activeMissionId);

  const handleGenerate = async (type: any) => {
    if (!activeMissionId) return;
    setGenerating(type);
    await new Promise(resolve => setTimeout(resolve, 2000));
    generateDocument(activeMissionId, type);
    setGenerating(null);
  };

  if (!activeMission) return <div className="p-8 text-slate-500">No active mission for documentation.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 space-y-6 max-w-[1600px] mx-auto"
    >
      <PageHeader 
        title="Auto Documentation" 
        subtitle="AI-Driven Report Generation"
        actions={
          <button className="flex items-center gap-2 px-6 py-2 rounded-xl bg-neon-blue text-navy-900 font-bold uppercase tracking-widest hover:bg-white transition-all text-xs">
            <Printer size={14} />
            Batch Print
          </button>
        }
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {docTypes.map((doc) => (
              <div key={doc.id} className="glass-panel p-5 hover:border-neon-blue/30 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-neon-blue transition-colors">
                    <FileText size={20} />
                  </div>
                  <button 
                    onClick={() => handleGenerate(doc.id)}
                    disabled={generating !== null}
                    className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-neon-blue hover:bg-neon-blue/10 transition-all"
                  >
                    {generating === doc.id ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                  </button>
                </div>
                <h3 className="text-sm font-bold text-white mb-1 tracking-tight">{doc.name}</h3>
                <p className="text-[11px] text-slate-500 leading-relaxed mb-4">{doc.desc}</p>
                <div className="flex items-center gap-2 text-[9px] font-bold text-neon-blue uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye size={10} />
                  Preview Template
                </div>
              </div>
            ))}
          </div>

          <div className="glass-panel p-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-6 flex items-center gap-2">
              <FileCheck size={14} className="text-neon-green" />
              Generated Archive
            </h3>
            <div className="space-y-3">
              {activeMission.documents.length > 0 ? activeMission.documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3 rounded-xl bg-navy-900/50 border border-slate-800 hover:border-slate-600 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-neon-blue">
                      <FileText size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{doc.name}</p>
                      <p className="text-[9px] text-slate-500 font-mono uppercase">Generated: {new Date().toLocaleTimeString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors">
                      <Share2 size={14} />
                    </button>
                    <button className="px-3 py-1.5 rounded-lg bg-neon-blue/10 text-neon-blue text-[9px] font-bold uppercase tracking-widest hover:bg-neon-blue hover:text-navy-900 transition-all">
                      Download PDF
                    </button>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12 text-slate-700">
                  <FileWarning size={32} className="mx-auto mb-3 opacity-20" />
                  <p className="text-[10px] uppercase tracking-widest">No documents generated yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-span-4 space-y-6">
          <div className="glass-panel p-6 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200">AI Compliance Check</h3>
            <div className="space-y-4">
              {[
                { label: 'Legal Framework', status: 'Verified' },
                { label: 'Financial Audit', status: 'Verified' },
                { label: 'Risk Mitigation', status: 'Pending' },
                { label: 'Resource Allocation', status: 'Verified' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className={clsx(
                      "text-[9px] font-bold uppercase tracking-widest",
                      item.status === 'Verified' ? 'text-neon-green' : 'text-amber-400'
                    )}>
                      {item.status}
                    </span>
                    <CheckCircle2 size={12} className={item.status === 'Verified' ? 'text-neon-green' : 'text-slate-700'} />
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-slate-800">
              <p className="text-[10px] text-slate-500 leading-relaxed italic">
                Documents are generated using the latest regional compliance data for <span className="text-white font-bold">{activeMission.location?.country || 'Global'}</span>.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">Advanced Export</h3>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Export full mission data to external systems including SAP, Oracle, and Government Portals.
            </p>
            <button className="w-full py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-[9px] font-bold uppercase tracking-widest hover:bg-white hover:text-navy-900 transition-all">
              Configure Integrations
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
