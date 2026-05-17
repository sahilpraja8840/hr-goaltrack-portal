import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface DashboardCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  color?: string;
  bg?: string;
  delay?: number;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({ 
  label, 
  value, 
  icon: Icon, 
  trend, 
  color = "text-blue-600",
  bg = "bg-blue-50",
  delay = 0 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
    >
      <div className={cn("p-3 rounded-2xl absolute top-6 right-6 transition-transform group-hover:scale-110", bg)}>
        <Icon className={color} size={24} />
      </div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.1em]">{label}</p>
      <h3 className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{value}</h3>
      {trend && (
        <div className="mt-4 flex items-center gap-1.5">
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{trend}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">vs last month</span>
        </div>
      )}
    </motion.div>
  );
};
