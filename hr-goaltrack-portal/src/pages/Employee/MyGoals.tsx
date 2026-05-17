import React, { useEffect, useState } from 'react';
import { 
  Lock, 
  Unlock, 
  MoreHorizontal, 
  Search, 
  Filter,
  CheckCircle2,
  Clock,
  FileText,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../../context/AuthContext';

interface MyGoal {
  _id: string;
  title: string;
  target: string;
  weightage: number;
  status: 'pending' | 'approved' | 'rejected';
  progress?: number;
}

const statusConfig = {
  'approved': { label: 'Validated', color: 'text-emerald-400', bg: 'bg-emerald-500/10', dot: 'bg-emerald-500', border: 'border-emerald-500/20' },
  'pending': { label: 'Awaiting', color: 'text-amber-400', bg: 'bg-amber-500/10', dot: 'bg-amber-500', border: 'border-amber-500/20' },
  'rejected': { label: 'Flagged', color: 'text-red-400', bg: 'bg-red-500/10', dot: 'bg-red-500', border: 'border-red-500/20' },
};

const approvalConfig = {
  'approved': { label: 'System Locked', color: 'text-blue-400', bg: 'bg-blue-500/10', icon: Lock },
  'pending': { label: 'Draft Mode', color: 'text-amber-400', bg: 'bg-amber-500/10', icon: Unlock },
  'rejected': { label: 'Correction Req', color: 'text-red-400', bg: 'bg-red-500/10', icon: FileText },
};

export default function MyGoals() {
  const { user } = useAuth();
  const [goals, setGoals] = useState<MyGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchGoals = async () => {
      if (!user) return;
      try {
        const response = await fetch('/api/goals', {
          headers: { 'Authorization': `Bearer ${user.token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setGoals(data);
        }
      } catch (err) {
        console.error("Failed to fetch goals:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchGoals();
  }, [user]);

  const filteredGoals = goals.filter(g => 
    g.title.toLowerCase().includes(search.toLowerCase())
  );

  const avgProgress = goals.length > 0 
    ? Math.round(goals.reduce((acc, curr) => acc + (curr.progress || 0), 0) / goals.length) 
    : 0;

  const approvedCount = goals.filter(g => g.status === 'approved').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">Core Objectives</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]">Active Vector Tracking • Synchronized to Master Node</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
            <input 
              type="text" 
              placeholder="Search Vectors..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="glass-dark border border-white/5 rounded-2xl py-3 pl-11 pr-4 text-[10px] font-black uppercase tracking-widest focus:ring-1 focus:ring-blue-500 outline-none w-64 shadow-2xl text-white placeholder:text-slate-700"
            />
          </div>
          <button className="p-3 glass-dark border border-white/5 rounded-2xl text-slate-500 hover:text-white transition-all shadow-xl active:scale-95">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="glass-dark p-8 rounded-[2rem] border border-white/5 shadow-2xl flex items-center gap-6"
         >
            <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center">
              <CheckCircle2 size={32} strokeWidth={1} />
            </div>
            <div>
              <p className="text-4xl font-black text-white tracking-tighter">{avgProgress}%</p>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Global Status</p>
            </div>
         </motion.div>
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="glass-dark p-8 rounded-[2rem] border border-white/5 shadow-2xl flex items-center gap-6"
         >
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center">
              <Lock size={32} strokeWidth={1} />
            </div>
            <div>
              <p className="text-4xl font-black text-white tracking-tighter">{approvedCount} | {goals.length}</p>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Validated Keys</p>
            </div>
         </motion.div>
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.3 }}
           className="glass-dark p-8 rounded-[2rem] border border-white/5 shadow-2xl flex items-center gap-6"
         >
            <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center">
              <Clock size={32} strokeWidth={1} />
            </div>
            <div>
              <p className="text-4xl font-black text-white tracking-tighter uppercase">Active</p>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Cycle Integrity</p>
            </div>
         </motion.div>
      </div>

      <div className="glass-dark rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden pb-10">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5">
                <th className="px-8 py-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Objective Vector</th>
                <th className="px-8 py-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Benchmark</th>
                <th className="px-8 py-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] text-center">Intensity</th>
                <th className="px-8 py-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Lock State</th>
                <th className="px-8 py-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Flux</th>
                <th className="px-8 py-8 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredGoals.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-8 py-20 text-center text-slate-600 font-bold uppercase tracking-widest text-xs">
                    No data detected in current sweep.
                  </td>
                </tr>
              ) : (
                filteredGoals.map((goal, idx) => {
                  const status = (statusConfig as any)[goal.status] || statusConfig.pending;
                  const approval = (approvalConfig as any)[goal.status] || approvalConfig.pending;
                  const ApprovalIcon = approval.icon;
                  const progress = goal.progress || 0;
                  
                  return (
                    <motion.tr 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + (idx * 0.05) }}
                      key={goal._id} 
                      className="group hover:bg-white/5 transition-all cursor-default"
                    >
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="text-sm font-black text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                            {goal.title}
                          </span>
                          <span className="text-[9px] text-slate-600 mt-1 font-bold uppercase tracking-widest">Vector ID: {goal._id.substring(0, 8)}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{goal.target}</span>
                      </td>
                      <td className="px-8 py-6 text-center text-white font-black text-sm">{goal.weightage}%</td>
                      <td className="px-8 py-6">
                        <div className={cn(
                          "inline-flex items-center gap-2 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border",
                          status.bg, status.color, (status as any).border
                        )}>
                          <div className={cn("w-1 h-1 rounded-full animate-ping", status.dot)} />
                          {status.label}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className={cn(
                          "inline-flex items-center gap-2 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-white/5 bg-white/5",
                          approval.color
                        )}>
                          <ApprovalIcon size={10} strokeWidth={3} />
                          {approval.label}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="w-32">
                          <div className="flex justify-between items-center text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1.5">
                            <span>{progress}%</span>
                          </div>
                          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 1.5, delay: 0.8, ease: "anticipate" }}
                              className={cn(
                                "h-full rounded-full",
                                progress === 100 ? "bg-emerald-500" : "bg-blue-600"
                              )}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-white hover:bg-white/10 rounded-xl transition-all">
                          <MoreHorizontal size={18} />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
