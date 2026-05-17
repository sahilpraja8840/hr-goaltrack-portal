import React from 'react';
import { Share2, Link2, Info } from 'lucide-react';

export default function SharedGoals() {
  const sharedGoals = [
    { name: 'Customer Satisfaction Score (CSAT)', owner: 'Marketing Dept', target: '4.5/5.0', weightage: 10, sync: 'Active' },
    { name: 'Operational Efficiency', owner: 'Operations Dept', target: '10% Reduction', weightage: 5, sync: 'Pending' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Shared Objectives</h1>
          <p className="text-slate-500 font-medium tracking-tight">Organization-wide goals that are inherited by your department.</p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex gap-4 max-w-2xl">
        <Info className="text-blue-500 shrink-0" size={20} />
        <p className="text-xs text-blue-700 font-medium leading-relaxed">
          Title and Targets of shared goals are defined at the organizational level and are read-only. You can only adjust the weightage assigned to these goals in your sheet.
        </p>
      </div>

      <div className="grid gap-4">
        {sharedGoals.map((goal, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-50 rounded-xl">
                <Share2 className="text-slate-400 font-bold" size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{goal.name}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{goal.owner}</span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full" />
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{goal.sync} Sync</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-12">
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target</p>
                <p className="text-sm font-bold text-slate-900">{goal.target}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weightage</p>
                <div className="relative mt-1">
                   <input 
                     type="number" 
                     defaultValue={goal.weightage} 
                     className="w-16 bg-slate-50 border border-slate-200 rounded-lg py-1 px-2 text-center text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                   />
                   <span className="absolute -right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">%</span>
                </div>
              </div>
              <button className="p-2 text-slate-300 hover:text-blue-600 transition-colors">
                <Link2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
