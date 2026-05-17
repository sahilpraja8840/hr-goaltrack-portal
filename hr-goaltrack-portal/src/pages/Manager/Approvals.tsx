import React, { useState, useEffect } from 'react';
import { 
  Check, 
  X, 
  Edit2, 
  Save, 
  User, 
  MessageSquare, 
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
  ChevronDown,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../../context/AuthContext';

interface PendingGoal {
  _id: string;
  employeeId: {
    name: string;
    department: string;
  };
  title: string;
  thrustArea: string;
  weightage: number;
  target: string;
  status: 'pending' | 'approved' | 'rejected';
}

export default function Approvals() {
  const { user } = useAuth();
  const [goals, setGoals] = useState<PendingGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<PendingGoal>>({});
  const [activeTab, setActiveTab] = useState<'pending' | 'history'>('pending');

  const fetchTeamGoals = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const response = await fetch('/api/goals/team', {
        headers: { 'Authorization': `Bearer ${user.token}` }
      });
      if (response.ok) {
        setGoals(await response.json());
      }
    } catch (err) {
      console.error("Failed to fetch team goals:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamGoals();
  }, [user]);

  const handleApprove = async (id: string) => {
    if (!user) return;
    try {
      const response = await fetch(`/api/goals/${id}/approve`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${user.token}` }
      });
      if (response.ok) {
        setGoals(goals.map(g => g._id === id ? { ...g, status: 'approved' } : g));
      }
    } catch (err) {
      alert("Failed to approve goal");
    }
  };

  const handleReject = async (id: string) => {
    if (!user) return;
    const feedback = prompt("Please provide feedback for rejection:");
    if (feedback === null) return;
    
    try {
      const response = await fetch(`/api/goals/${id}/reject`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ feedback })
      });
      if (response.ok) {
        setGoals(goals.map(g => g._id === id ? { ...g, status: 'rejected' } : g));
      }
    } catch (err) {
      alert("Failed to reject goal");
    }
  };

  const startEditing = (goal: PendingGoal) => {
    setEditingId(goal._id);
    setEditValues(goal);
  };

  const saveEdit = async (id: string) => {
    if (!user) return;
    try {
      const response = await fetch(`/api/goals/${id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(editValues)
      });
      if (response.ok) {
        const updatedGoal = await response.json();
        setGoals(goals.map(g => g._id === id ? { ...g, ...updatedGoal } : g));
        setEditingId(null);
      }
    } catch (err) {
      alert("Failed to update goal");
    }
  };

  const filteredGoals = activeTab === 'pending' 
    ? goals.filter(g => g.status === 'pending')
    : goals.filter(g => g.status !== 'pending');

  if (loading && goals.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Goal Approvals</h1>
          <p className="text-slate-500 font-medium">Review and validate the objectives submitted by your direct reports.</p>
        </div>
        <div className="flex bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
           <button 
             onClick={() => setActiveTab('pending')}
             className={cn(
               "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
               activeTab === 'pending' ? "bg-blue-50 text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-900"
             )}
           >
             Pending
           </button>
           <button 
             onClick={() => setActiveTab('history')}
             className={cn(
               "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
               activeTab === 'history' ? "bg-blue-50 text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-900"
             )}
           >
             History
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredGoals.length === 0 ? (
          <div className="bg-white border border-slate-200 border-dashed rounded-3xl p-20 text-center">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Check size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              {activeTab === 'pending' ? 'All caught up!' : 'No history yet'}
            </h3>
            <p className="text-slate-500 mt-2">
              {activeTab === 'pending' 
                ? 'There are no pending goals awaiting your approval.'
                : 'Goals you have reviewed will appear here.'
              }
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">
                    <th className="px-8 py-5">Employee</th>
                    <th className="px-8 py-5">Goal Title</th>
                    <th className="px-8 py-5 text-center">Weightage</th>
                    <th className="px-8 py-5">Target</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {filteredGoals.map((goal) => (
                      <motion.tr 
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, x: 20 }}
                        key={goal._id} 
                        className="group hover:bg-slate-50/50 transition-all"
                      >
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <img 
                              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${goal.employeeId.name}`} 
                              className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200" 
                              alt="" 
                            />
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-900">{goal.employeeId.name}</span>
                              <span className="text-[10px] font-medium text-slate-400">{goal.employeeId.department}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          {editingId === goal._id ? (
                            <input 
                              type="text" 
                              value={editValues.title} 
                              onChange={(e) => setEditValues({...editValues, title: e.target.value})}
                              className="w-full bg-white border border-blue-200 rounded-lg py-1 px-3 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                          ) : (
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-900 line-clamp-1">{goal.title}</span>
                              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded w-fit mt-1 uppercase tracking-tighter">
                                {goal.thrustArea}
                              </span>
                            </div>
                          )}
                        </td>
                        <td className="px-8 py-6 text-center">
                          {editingId === goal._id ? (
                            <input 
                              type="number" 
                              value={editValues.weightage} 
                              onChange={(e) => setEditValues({...editValues, weightage: parseInt(e.target.value)})}
                              className="w-16 bg-white border border-blue-200 rounded-lg py-1 px-2 text-center text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                          ) : (
                            <span className="text-sm font-extrabold text-slate-900">{goal.weightage}%</span>
                          )}
                        </td>
                        <td className="px-8 py-6">
                          {editingId === goal._id ? (
                            <input 
                              type="text" 
                              value={editValues.target} 
                              onChange={(e) => setEditValues({...editValues, target: e.target.value})}
                              className="w-full bg-white border border-blue-200 rounded-lg py-1 px-3 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                          ) : (
                            <span className="text-sm font-semibold text-slate-600">{goal.target}</span>
                          )}
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center justify-end gap-2">
                            {editingId === goal._id ? (
                              <button 
                                onClick={() => saveEdit(goal._id)}
                                className="p-2 bg-emerald-600 text-white rounded-lg shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all"
                              >
                                <Save size={16} />
                              </button>
                            ) : (
                              <>
                                {activeTab === 'pending' && (
                                  <>
                                    <button 
                                      onClick={() => startEditing(goal)}
                                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                    >
                                      <Edit2 size={16} />
                                    </button>
                                    <div className="h-4 w-px bg-slate-200 mx-1" />
                                    <button 
                                      onClick={() => handleApprove(goal._id)}
                                      className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                                      title="Approve"
                                    >
                                      <ThumbsUp size={16} />
                                    </button>
                                    <button 
                                      onClick={() => handleReject(goal._id)}
                                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                      title="Reject"
                                    >
                                      <ThumbsDown size={16} />
                                    </button>
                                  </>
                                )}
                                {activeTab === 'history' && (
                                  <span className={cn(
                                    "px-2 py-1 rounded text-[10px] font-bold uppercase",
                                    goal.status === 'approved' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                                  )}>
                                    {goal.status}
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
               <p className="text-xs text-slate-500 font-medium">Showing {filteredGoals.length} {activeTab} goal sheets</p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-4">
        <AlertCircle className="text-amber-500 shrink-0" size={24} />
        <div>
          <h4 className="text-sm font-bold text-amber-900">Review Policy Reminder</h4>
          <p className="text-xs text-amber-700 mt-1 font-medium leading-relaxed">
            Ensure all goal weightages for an individual employee sum to 100% before final approval. Inline edits are logged for auditing purposes.
          </p>
        </div>
      </div>
    </div>
  );
}
