import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { MoreVertical, Lock } from 'lucide-react';

interface Goal {
  id: string;
  title: string;
  target: string;
  weightage: number;
  status: 'pending' | 'approved' | 'rejected';
  progress: number;
  isLocked?: boolean;
}

interface GoalTableProps {
  goals: Goal[];
}

export const GoalTable: React.FC<GoalTableProps> = ({ goals }) => {
  return (
    <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">
              <th className="px-8 py-5">Goal / Objective</th>
              <th className="px-8 py-5">Target</th>
              <th className="px-8 py-5 text-center">Weight</th>
              <th className="px-8 py-5">Status</th>
              <th className="px-8 py-5">Progress</th>
              <th className="px-8 py-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <AnimatePresence>
              {goals.map((goal, idx) => (
                <motion.tr 
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={goal.id} 
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-8 py-6 max-w-sm">
                    <div className="flex items-center gap-3">
                      {goal.isLocked && <Lock size={14} className="text-slate-300" />}
                      <span className="text-sm font-bold text-slate-900 truncate">{goal.title}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-semibold text-slate-500">{goal.target}</span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="text-sm font-black text-slate-900 tracking-tighter">{goal.weightage}%</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider",
                      goal.status === 'approved' ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                      goal.status === 'rejected' ? "bg-red-50 text-red-600 border border-red-100" :
                      "bg-amber-50 text-amber-600 border border-amber-100"
                    )}>
                      {goal.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div style={{ width: `${goal.progress}%` }} className="h-full bg-blue-600 rounded-full" />
                      </div>
                      <span className="text-[10px] font-black text-slate-900">{goal.progress}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};
