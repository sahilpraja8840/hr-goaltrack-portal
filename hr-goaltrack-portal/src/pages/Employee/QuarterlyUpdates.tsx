import React, { useState, useEffect } from 'react';
import { 
  Target, 
  ChevronDown, 
  Save, 
  Clock, 
  TrendingUp,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../../context/AuthContext';

interface Goal {
  _id: string;
  title: string;
  target: string;
  status: string;
}

export default function QuarterlyUpdates() {
  const { user } = useAuth();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [selectedGoalId, setSelectedGoalId] = useState('');
  const [actualAchievement, setActualAchievement] = useState('');
  const [status, setStatus] = useState('on-track');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [quarter, setQuarter] = useState('Q1');

  useEffect(() => {
    const fetchGoals = async () => {
      if (!user) return;
      try {
        const response = await fetch('/api/goals', {
          headers: { 'Authorization': `Bearer ${user.token}` }
        });
        if (response.ok) {
          const data = await response.json();
          const approvedGoals = data.filter((g: any) => g.status === 'approved');
          setGoals(approvedGoals);
          if (approvedGoals.length > 0) {
            setSelectedGoalId(approvedGoals[0]._id);
          }
        }
      } catch (err) {
        console.error("Failed to fetch goals:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchGoals();
  }, [user]);

  const selectedGoal = goals.find(g => g._id === selectedGoalId);

  const handleSave = async () => {
    if (!user || !selectedGoalId) return;
    setSaving(true);
    try {
      const response = await fetch('/api/goals/achievements', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({
          goalId: selectedGoalId,
          quarter,
          actual: actualAchievement,
          status,
          planned: selectedGoal?.target || '',
          comments: ""
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update progress');
      }

      alert('Progress updated successfully!');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  if (goals.length === 0) {
    return (
      <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
          <Target className="text-slate-400" size={32} />
        </div>
        <h2 className="text-xl font-bold text-slate-900">No Approved Goals Found</h2>
        <p className="text-slate-500 max-w-md mx-auto">You can only update quarterly progress for goals that have been approved by your manager.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Quarterly Progress Update</h1>
          <p className="text-slate-500 font-medium">Record your achievements and update the status of your strategic objectives.</p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={quarter}
            onChange={(e) => setQuarter(e.target.value)}
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold shadow-sm outline-none cursor-pointer"
          >
            <option value="Q1">Q1FY24</option>
            <option value="Q2">Q2FY24</option>
            <option value="Q3">Q3FY24</option>
            <option value="Q4">Q4FY24</option>
          </select>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-xl border border-blue-100 text-sm font-bold">
            <Clock size={16} />
            Review Period Active
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
            {/* Goal Selection */}
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Target size={18} className="text-blue-600" />
                Select Goal to Update
              </label>
              <div className="relative">
                <select 
                  value={selectedGoalId}
                  onChange={(e) => setSelectedGoalId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-5 text-sm font-semibold focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer transition-all"
                >
                  {goals.map(goal => (
                    <option key={goal._id} value={goal._id}>{goal.title}</option>
                  ))}
                </select>
                <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Planned Target (Display) */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700">Planned Target</label>
                <div className="bg-slate-50 border border-slate-100 rounded-xl py-4 px-5 text-slate-900 font-bold text-lg">
                  {selectedGoal?.target || 'N/A'}
                </div>
                <p className="text-xs text-slate-400 font-medium italic">* This target was approved by your manager</p>
              </div>

              {/* Actual Achievement (Input) */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700">Actual Achievement</label>
                <input 
                  type="text"
                  placeholder="Enter current result..."
                  value={actualAchievement}
                  onChange={(e) => setActualAchievement(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl py-4 px-5 text-lg font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Status Dropdown */}
              <div className="space-y-4">
                <label className="text-sm font-bold text-slate-700">Operational Status</label>
                <div className="relative">
                  <select 
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-5 text-sm font-semibold focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer transition-all"
                  >
                    <option value="on-track">On Track</option>
                    <option value="delayed">Delayed</option>
                    <option value="achieved">Achieved</option>
                    <option value="behind">Behind Schedule</option>
                  </select>
                  <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <p className="text-xs text-blue-700 font-bold uppercase tracking-wider mb-2">Pro Tip</p>
                <p className="text-sm text-blue-800 font-medium leading-relaxed">
                  Be as specific as possible. Instead of "Going well", use "Reached 80% of target regional expansion."
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button 
                onClick={handleSave}
                disabled={saving || !actualAchievement}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold px-10 py-4 rounded-2xl transition-all shadow-xl shadow-blue-100 flex items-center gap-3"
              >
                {saving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                Save Quarterly Update
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar/Context */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl">
             <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-600 rounded-xl">
                  <TrendingUp size={20} />
                </div>
                <h3 className="font-bold">Quarterly Insights</h3>
             </div>
             <div className="space-y-6">
                <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-800">
                   <p className="text-xs text-slate-300 font-medium leading-relaxed">
                     Your updates are visible to your manager for quarterly performance reviews. Frequent updates lead to better alignment.
                   </p>
                </div>
                <div className="space-y-2">
                   <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Reporting Health</p>
                   <div className="flex items-center gap-4">
                      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                         <div className="h-full w-full bg-blue-500" />
                      </div>
                      <span className="text-sm font-bold">Good</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
