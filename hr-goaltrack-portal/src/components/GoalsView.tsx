import React from 'react';
import { 
  MoreVertical, 
  Plus, 
  Filter, 
  Search,
  Calendar,
  User as UserIcon,
  CheckCircle2,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Goal } from '@/src/types';

const goals: Goal[] = [
  { 
    id: '1', 
    title: 'Q2 Performance Reviews', 
    employee: 'Sales Department', 
    progress: 75, 
    status: 'on-track', 
    dueDate: 'June 30, 2024',
    category: 'Human Resources'
  },
  { 
    id: '2', 
    title: 'Customer Satisfaction Audit', 
    employee: 'Support Team', 
    progress: 45, 
    status: 'at-risk', 
    dueDate: 'July 15, 2024',
    category: 'Operations'
  },
  { 
    id: '3', 
    title: 'Cloud Infrastructure Upgrade', 
    employee: 'Engineering Unit', 
    progress: 100, 
    status: 'completed', 
    dueDate: 'May 10, 2024',
    category: 'Technology'
  },
  { 
    id: '4', 
    title: 'New Branding Launch', 
    employee: 'Marketing Lab', 
    progress: 20, 
    status: 'delayed', 
    dueDate: 'August 01, 2024',
    category: 'Marketing'
  },
  { 
    id: '5', 
    title: 'Diversity & Inclusion Training', 
    employee: 'All Staff', 
    progress: 90, 
    status: 'on-track', 
    dueDate: 'June 15, 2024',
    category: 'Human Resources'
  },
];

const statusStyles = {
  'on-track': { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: CheckCircle2, border: 'border-emerald-100' },
  'at-risk': { bg: 'bg-amber-50', text: 'text-amber-700', icon: AlertTriangle, border: 'border-amber-100' },
  'completed': { bg: 'bg-blue-50', text: 'text-blue-700', icon: CheckCircle2, border: 'border-blue-100' },
  'delayed': { bg: 'bg-red-50', text: 'text-red-700', icon: Clock, border: 'border-red-100' },
};

export const GoalsView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-5 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Strategic Goals</h1>
          <p className="text-slate-500 font-medium tracking-tight">Manage and monitor organizational objectives across all departments.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 border border-slate-200 bg-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-blue-200">
            <Plus size={16} />
            Add Goal
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {goals.map((goal, idx) => {
          const style = statusStyles[goal.status];
          const StatusIcon = style.icon;
          
          return (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={goal.id} 
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all group"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase tracking-wider">
                      {goal.category}
                    </span>
                    <div className={cn(
                      "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border",
                      style.bg, style.text, style.border
                    )}>
                      <StatusIcon size={14} />
                      {goal.status.replace('-', ' ')}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{goal.title}</h3>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3">
                    <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                      <UserIcon size={16} />
                      {goal.employee}
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                      <Calendar size={16} />
                      Due: {goal.dueDate}
                    </div>
                  </div>
                </div>

                <div className="w-full lg:w-64 space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-bold text-slate-900">{goal.progress}%</span>
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-tighter">Progress</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${goal.progress}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className={cn(
                        "h-full rounded-full",
                        goal.status === 'at-risk' ? 'bg-amber-500' : 
                        goal.status === 'delayed' ? 'bg-red-500' : 'bg-blue-600'
                      )}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                    <MoreVertical size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center justify-center pt-8">
         <button className="text-sm font-bold text-blue-600 hover:underline">
            Load more goals
         </button>
      </div>
    </div>
  );
};
