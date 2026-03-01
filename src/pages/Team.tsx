import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  CheckSquare, 
  Clock, 
  AlertCircle, 
  Plus, 
  MoreVertical,
  Calendar,
  UserPlus
} from 'lucide-react';
import { clsx } from 'clsx';

export default function Team() {
  const tasks = [
    { id: 1, title: 'Finalize Venue Contract', assignee: 'Rahul S.', priority: 'High', status: 'In Progress', deadline: '24h' },
    { id: 2, title: 'Sponsor Pitch Deck v2', assignee: 'Priya K.', priority: 'Medium', status: 'Review', deadline: '48h' },
    { id: 3, title: 'Social Media Calendar', assignee: 'Amit B.', priority: 'Low', status: 'Pending', deadline: '3d' },
    { id: 4, title: 'Security Clearances', assignee: 'Sneha M.', priority: 'High', status: 'Completed', deadline: 'Done' },
  ];

  const team = [
    { name: 'Rahul Sharma', role: 'Event Lead', status: 'Active', load: 85 },
    { name: 'Priya Kapoor', role: 'Marketing', status: 'Active', load: 60 },
    { name: 'Amit Bajaj', role: 'Logistics', status: 'Away', load: 40 },
    { name: 'Sneha Mehta', role: 'Finance', status: 'Active', load: 75 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Team <span className="text-neon-blue">& Task</span> Control</h1>
          <p className="text-sm text-slate-500">Collaborative task orchestration and resource management.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white font-bold text-xs hover:bg-slate-700 transition-all">
            <UserPlus size={16} />
            Invite Member
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-blue text-navy-900 font-bold text-xs hover:scale-105 transition-all">
            <Plus size={16} />
            New Task
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <CheckSquare size={18} className="text-neon-blue" />
              Active Tasks
            </h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-blue" />
                <span className="text-[10px] text-slate-500 uppercase">In Progress</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-purple" />
                <span className="text-[10px] text-slate-500 uppercase">Review</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-4 flex items-center justify-between group hover:border-neon-blue/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className={clsx(
                    "w-10 h-10 rounded-xl flex items-center justify-center border",
                    task.status === 'Completed' ? "bg-neon-green/10 border-neon-green/20 text-neon-green" :
                    task.status === 'Review' ? "bg-neon-purple/10 border-neon-purple/20 text-neon-purple" :
                    "bg-navy-900 border-slate-800 text-slate-500"
                  )}>
                    <CheckSquare size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">{task.title}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] text-slate-500 font-mono uppercase">{task.assignee}</span>
                      <span className="text-[10px] text-slate-700">•</span>
                      <span className={clsx(
                        "text-[10px] font-bold uppercase",
                        task.priority === 'High' ? "text-red-500" : "text-amber-400"
                      )}>{task.priority} Priority</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-[10px] font-mono text-slate-500 uppercase">Deadline</p>
                    <p className="text-xs font-bold text-slate-300">{task.deadline}</p>
                  </div>
                  <button className="p-2 text-slate-600 hover:text-white transition-colors">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-4 space-y-6">
          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-6">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <Users size={18} className="text-neon-purple" />
              Team Availability
            </h3>
            <div className="space-y-6">
              {team.map((member, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-400">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-200">{member.name}</p>
                        <p className="text-[10px] text-slate-500 uppercase">{member.role}</p>
                      </div>
                    </div>
                    <div className={clsx(
                      "w-2 h-2 rounded-full",
                      member.status === 'Active' ? "bg-neon-green shadow-[0_0_8px_rgba(57,255,20,0.5)]" : "bg-slate-700"
                    )} />
                  </div>
                  <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className={clsx(
                        "h-full transition-all duration-1000",
                        member.load > 80 ? "bg-red-500" : "bg-neon-blue"
                      )} 
                      style={{ width: `${member.load}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-slate-200 flex items-center gap-2">
              <Calendar size={18} className="text-neon-green" />
              Upcoming Deadlines
            </h3>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3">
                <AlertCircle size={16} className="text-red-500" />
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-red-500 uppercase">Overdue</p>
                  <p className="text-xs text-slate-300">Sponsorship Prospectus</p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center gap-3">
                <Clock size={16} className="text-amber-400" />
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-amber-400 uppercase">Due Today</p>
                  <p className="text-xs text-slate-300">Vendor Shortlisting</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
