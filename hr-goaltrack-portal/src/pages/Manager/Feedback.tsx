import React from 'react';
import { MessageSquare, ThumbsUp, HelpCircle, Star, Send } from 'lucide-react';

export default function Feedback() {
  const feedbackRequests = [
    { id: 1, from: 'Alex Rivera', subject: 'Quarterly Project Impact', date: '2 hours ago', seed: 'Alex' },
    { id: 2, from: 'Monica Geyer', subject: 'Team Collaboration Feedback', date: 'Yesterday', seed: 'Monica' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Feedback Corridor</h1>
          <p className="text-slate-500 font-medium tracking-tight">Gathering insights and providing constructive reviews for your team's growth.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-200 flex items-center gap-2">
           <Send size={18} />
           Request Feedback
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 space-y-6">
           <h3 className="font-bold text-slate-900 text-sm uppercase tracking-[0.2em] ml-2">Recent Requests</h3>
           <div className="space-y-4">
              {feedbackRequests.map((req) => (
                <div key={req.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                   <div className="flex items-center gap-3 mb-4">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${req.seed}`} className="w-8 h-8 rounded-full bg-slate-100" alt="" />
                      <div>
                         <p className="text-sm font-bold text-slate-900">{req.from}</p>
                         <p className="text-[10px] text-slate-400 font-bold">{req.date}</p>
                      </div>
                   </div>
                   <h4 className="text-xs font-bold text-slate-600 line-clamp-1 group-hover:text-blue-600 uppercase tracking-tight">{req.subject}</h4>
                </div>
              ))}
           </div>
        </div>

        <div className="md:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
           <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-4">
                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Alex`} className="w-12 h-12 rounded-2xl bg-white shadow-sm p-1" alt="" />
                 <div>
                    <h3 className="text-lg font-bold text-slate-900">Alex Rivera</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Senior Developer</p>
                 </div>
              </div>
              <div className="flex gap-2">
                 {[1,2,3,4,5].map(s => <Star key={s} size={18} className={s <= 4 ? "fill-amber-400 text-amber-400" : "text-slate-200"} />)}
              </div>
           </div>
           
           <div className="p-8 space-y-8 flex-1">
              <div className="space-y-4">
                 <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <ThumbsUp size={14} className="text-emerald-500" /> Key Strengths
                 </h4>
                 <div className="flex flex-wrap gap-2">
                    {['Architecture Planning', 'React Performance', 'Mentorship'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-100 tracking-tight">{tag}</span>
                    ))}
                 </div>
              </div>

              <div className="space-y-4">
                 <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <HelpCircle size={14} className="text-blue-500" /> Growth Opportunities
                 </h4>
                 <textarea 
                    rows={4} 
                    placeholder="Where can Alex improve in the next cycle?"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                 />
              </div>
           </div>

           <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold text-sm hover:bg-black transition-all shadow-xl shadow-slate-200 flex items-center gap-2">
                 Submit Review
                 <Send size={16} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
