import React from 'react';
import { Target, Hash, Percent, Timer, HelpCircle, Save } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const GoalForm: React.FC = () => {
  return (
    <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Objective Thrust Area</label>
          <div className="relative">
             <Target className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
             <select className="w-full bg-slate-50 border border-slate-100 rounded-[1.5rem] py-4 pl-16 pr-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none appearance-none transition-all">
                <option>Strategic Growth</option>
                <option>Customer Centricity</option>
                <option>Operational Excellence</option>
                <option>People & Culture</option>
             </select>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Goal Identifier</label>
          <input 
             type="text" 
             placeholder="e.g., Expand Cloud Operations"
             className="w-full bg-slate-50 border border-slate-100 rounded-[1.5rem] py-4 px-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        <div className="space-y-3 md:col-span-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Success Definition (Long Description)</label>
          <textarea 
             rows={4}
             placeholder="Detail the metrics of success for this objective..."
             className="w-full bg-slate-50 border border-slate-100 rounded-[1.5rem] p-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">UOM (Unit of Measure)</label>
          <div className="grid grid-cols-4 gap-3">
             {[
               { id: 'num', icon: Hash, label: 'Numeric' },
               { id: 'pct', icon: Percent, label: 'Percent' },
               { id: 'tim', icon: Timer, label: 'Timeline' },
               { id: 'bin', icon: CheckCircle, label: 'Binary' }
             ].map((uom, i) => (
                <button key={uom.id} className={cn(
                  "flex flex-col items-center justify-center p-4 rounded-2xl border transition-all gap-2",
                  i === 1 ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-slate-100 text-slate-400 hover:border-slate-200"
                )}>
                   <uom.icon size={20} />
                   <span className="text-[8px] font-bold uppercase">{uom.label}</span>
                </button>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Quantifiable Target</label>
              <input type="text" placeholder="100%" className="w-full bg-slate-50 border border-slate-100 rounded-[1.2rem] py-4 px-6 text-lg font-black text-slate-900 outline-none" />
           </div>
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Allocation Weight</label>
              <div className="relative">
                <input type="number" defaultValue={20} className="w-full bg-slate-50 border border-slate-100 rounded-[1.2rem] py-4 px-6 text-lg font-black text-blue-600 outline-none" />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 font-black text-slate-300">%</span>
              </div>
           </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-10 border-t border-slate-50">
        <button className="text-slate-400 font-bold text-sm flex items-center gap-2 hover:text-slate-900 transition-colors">
          <HelpCircle size={18} />
          Guidelines for Goal Setting
        </button>
        <div className="flex gap-4">
           <button className="px-8 py-4 rounded-[1.5rem] text-sm font-bold text-slate-500 hover:bg-slate-50 transition-all">Clear Form</button>
           <button className="bg-slate-900 text-white px-10 py-4 rounded-[1.5rem] font-bold text-sm hover:bg-black transition-all shadow-2xl shadow-slate-200 flex items-center gap-2">
              <Save size={18} />
              Register Objective
           </button>
        </div>
      </div>
    </div>
  );
};

const CheckCircle = ({ size, className }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);
