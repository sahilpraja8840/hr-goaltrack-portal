import React from 'react';
import { Lock, Unlock, AlertCircle, RefreshCw, User, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

export default function UnlockGoals() {
  const lockedUsers = [
    { id: 1, name: 'Jessie James', dept: 'Marketing', lockDate: '2024-05-10', reason: 'Sheet Approved', seed: 'Jessie' },
    { id: 2, name: 'Rick Grimes', dept: 'Operations', lockDate: '2024-05-12', reason: 'Cycle Closed', seed: 'Rick' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Unlock Goal Sheets</h1>
        <p className="text-slate-500 font-medium">Re-enable editing for employees who reached a terminal state or missed the window.</p>
      </div>

      <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl flex gap-5 max-w-3xl">
         <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center shrink-0">
            <Lock className="text-amber-600" size={24} />
         </div>
         <div>
            <h3 className="font-bold text-amber-900">Administrative Override</h3>
            <p className="text-xs text-amber-800 mt-1 leading-relaxed font-medium">
               Unlocking a goal sheet allows the employee to modify their objectives even if they were previously approved or locked by the system. All unlocks are logged in the audit trail.
            </p>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {lockedUsers.map((user, i) => (
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: i * 0.1 }}
             key={user.id} 
             className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm relative overflow-hidden group"
            >
              <div className="flex items-center gap-4 mb-6">
                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.seed}`} className="w-12 h-12 rounded-2xl bg-slate-50" alt="" />
                 <div>
                    <h4 className="font-bold text-slate-900">{user.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user.dept}</p>
                 </div>
                 <div className="absolute top-6 right-6">
                    <Lock size={18} className="text-slate-200 group-hover:text-amber-400 transition-colors" />
                 </div>
              </div>

              <div className="space-y-4 py-4 border-t border-slate-50">
                 <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-400 flex items-center gap-1.5"><Calendar size={14} /> Locked On</span>
                    <span className="text-slate-900 tracking-tighter">{user.lockDate}</span>
                 </div>
                 <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-400 flex items-center gap-1.5"><AlertCircle size={14} /> Root Cause</span>
                    <span className="text-slate-900 tracking-tighter">{user.reason}</span>
                 </div>
              </div>

              <button className="w-full mt-6 bg-slate-900 text-white font-bold py-3 rounded-2xl text-xs hover:bg-black transition-all flex items-center justify-center gap-2 group-hover:shadow-xl group-hover:shadow-slate-200">
                 <Unlock size={14} />
                 Request Peer Unlock
              </button>
           </motion.div>
         ))}
      </div>

      <div className="bg-white rounded-[2rem] p-8 border border-slate-200 border-dashed text-center max-w-sm mx-auto">
         <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
            <RefreshCw size={24} className="text-slate-300" />
         </div>
         <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest">No Recent Requests</h4>
         <p className="text-[10px] text-slate-300 font-medium mt-2">All unlock queues are currently clear.</p>
      </div>
    </div>
  );
}
