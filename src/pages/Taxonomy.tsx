import React from 'react';
import { motion } from 'motion/react';
import { 
  Globe, 
  Shield, 
  Heart, 
  Sprout, 
  Music, 
  Trophy, 
  Cpu, 
  Users, 
  Zap, 
  Factory, 
  Scale, 
  TrendingUp, 
  Building, 
  Flag, 
  Monitor, 
  Rocket, 
  HandHelping,
  GraduationCap,
  Briefcase,
  Building2,
  Home,
  Dna
} from 'lucide-react';
import { MissionCategory } from '../types';

const categories: { name: MissionCategory; icon: any; color: string; description: string }[] = [
  { name: 'Personal & Family', icon: Home, color: 'text-pink-400', description: 'Weddings, funerals, family reunions, and personal milestones.' },
  { name: 'Education & Academic', icon: GraduationCap, color: 'text-blue-400', description: 'Conferences, graduations, research symposiums, and campus fests.' },
  { name: 'Corporate & Business', icon: Briefcase, color: 'text-indigo-400', description: 'Product launches, AGMs, team building, and trade shows.' },
  { name: 'Government & Public Sector', icon: Building2, color: 'text-slate-400', description: 'Town halls, public hearings, and state ceremonies.' },
  { name: 'Defense & Security', icon: Shield, color: 'text-red-400', description: 'Ceremonial parades, non-classified logistics, and drills.' },
  { name: 'Healthcare & Medical', icon: Heart, color: 'text-rose-400', description: 'Medical camps, health summits, and hospital logistics.' },
  { name: 'Agriculture & Rural Development', icon: Sprout, color: 'text-emerald-400', description: 'Farmer meets, rural infrastructure, and crop cycles.' },
  { name: 'Religious & Spiritual', icon: Zap, color: 'text-amber-400', description: 'Festivals, pilgrimages, and spiritual retreats.' },
  { name: 'Arts, Culture & Entertainment', icon: Music, color: 'text-purple-400', description: 'Concerts, exhibitions, and film festivals.' },
  { name: 'Sports & Recreation', icon: Trophy, color: 'text-orange-400', description: 'Tournaments, marathons, and club meets.' },
  { name: 'Science & Technology', icon: Cpu, color: 'text-cyan-400', description: 'Hackathons, tech summits, and innovation labs.' },
  { name: 'NGO & Social Impact', icon: HandHelping, color: 'text-teal-400', description: 'Fundraisers, charity drives, and social campaigns.' },
  { name: 'Emergency & Crisis Management', icon: AlertCircle, color: 'text-red-500', description: 'Disaster relief, emergency drills, and crisis response.' },
  { name: 'Industrial & Infrastructure', icon: Factory, color: 'text-zinc-400', description: 'Plant openings, safety audits, and site logistics.' },
  { name: 'Legal & Judicial', icon: Scale, color: 'text-amber-600', description: 'Court proceedings, legal seminars, and arbitration.' },
  { name: 'Financial & Economic', icon: TrendingUp, color: 'text-green-400', description: 'Economic forums, banking summits, and fiscal planning.' },
  { name: 'Real Estate & Urban Development', icon: Building, color: 'text-stone-400', description: 'Property launches, urban planning, and site visits.' },
  { name: 'International & Diplomatic', icon: Flag, color: 'text-blue-600', description: 'Summits, diplomatic visits, and treaty signings.' },
  { name: 'Digital & Virtual Events', icon: Monitor, color: 'text-sky-400', description: 'Webinars, virtual summits, and online launches.' },
  { name: 'Scientific & Space Missions', icon: Rocket, color: 'text-violet-400', description: 'Launch events, space research, and astronomical meets.' },
  { name: 'Social Welfare Programs', icon: Users, color: 'text-orange-500', description: 'Welfare drives, community support, and aid distribution.' },
  { name: 'Custom / Unknown Missions', icon: Globe, color: 'text-slate-500', description: 'Any other organized human activity worldwide.' },
];

import { AlertCircle } from 'lucide-react';

export default function Taxonomy() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Global <span className="text-neon-blue">Taxonomy</span></h1>
        <p className="text-sm text-slate-500">Universal orchestration framework for all organized human activities across 22+ sectors.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.02 }}
            className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 hover:border-neon-blue/30 transition-all group cursor-default"
          >
            <div className={`w-12 h-12 rounded-xl bg-navy-900 flex items-center justify-center mb-4 border border-slate-800 group-hover:border-neon-blue/20 transition-colors ${cat.color}`}>
              <cat.icon size={24} />
            </div>
            <h3 className="text-sm font-bold text-slate-200 mb-2 group-hover:text-neon-blue transition-colors">{cat.name}</h3>
            <p className="text-[11px] text-slate-500 leading-relaxed">{cat.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
