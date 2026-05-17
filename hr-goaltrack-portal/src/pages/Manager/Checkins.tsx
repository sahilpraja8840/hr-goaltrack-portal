import React from 'react';
import { Calendar, User, CheckCircle2, AlertCircle, Save } from 'lucide-react';

export default function Checkins() {
  const list = [
    { name: 'Sarah Miller', goal: 'Frontend Optimization', planned: '80%', actual: '75%', status: 'On Track', comments: 'Pending asset compression task.' },
    { name: 'Tom Hardy', goal: 'Cloud Migration', planned: '45%', actual: '40%', status: 'Delayed', comments: 'Waiting for AWS account permission.' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 font-sans tracking-tight">Performance Check-ins</h1>
        <p className="text-slate-500 font-medium">Record and track monthly progress discussions with your team.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-blue-50 rounded-[2rem] flex items-center justify-center mb-4">
              <Calendar size={32} className="text-blue-600" />
            </div>
            <h3 className="font-bold text-slate-900">Cycle: May 2024</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Status: Active</p>
            <div className="w-full mt-6 space-y-3">
               <div className="flex justify-between text-xs font-bold">
                 <span className="text-slate-400">Completion</span>
                 <span className="text-slate-900">65%</span>
               </div>
               <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                 <div className="w-[65%] h-full bg-blue-600 rounded-full" />
               </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
           {list.map((item, i) => (
             <div key={i} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-8 space-y-6 hover:shadow-md transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img 
                       src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.name}`} 
                       className="w-12 h-12 rounded-2xl bg-slate-100" 
                       alt="" 
                    />
                    <div>
                       <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                       <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.goal}</p>
                    </div>
                  </div>
                  <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${item.status === 'On Track' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                    {item.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-slate-100">
                   <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Planned Target</p>
                      <p className="text-xl font-black text-slate-900">{item.planned}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Actual Achievement</p>
                      <input 
                         type="text" 
                         defaultValue={item.actual} 
                         className="w-20 bg-slate-50 border border-slate-200 rounded-lg px-2 py-0.5 text-xl font-black text-blue-600 outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                   </div>
                   <div className="md:col-span-2 space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Manager Comments</p>
                      <p className="text-xs font-medium text-slate-600 leading-relaxed italic">"{item.comments}"</p>
                   </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                   <div className="flex-1">
                      <input 
                         type="text" 
                         placeholder="Add your monthly assessment..." 
                         className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
                      />
                   </div>
                   <button className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-black transition-all flex items-center gap-2 shadow-lg shadow-slate-200">
                      <Save size={18} />
                      Save Log
                   </button>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
