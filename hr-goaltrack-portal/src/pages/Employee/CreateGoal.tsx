import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  AlertCircle, 
  CheckCircle2, 
  Info,
  ChevronDown,
  Target,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface DraftGoal {
  id: string;
  thrustArea: string;
  title: string;
  description: string;
  uom: string;
  target: string;
  weightage: number;
}

const thrustAreas = [
  "Strategic Growth",
  "Operational Excellence",
  "Customer Centricity",
  "Innovation & Technology",
  "People & Culture"
];

const uomOptions = [
  "Numeric",
  "Percentage",
  "Timeline",
  "Zero based"
];

export default function CreateGoal() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [goals, setGoals] = useState<DraftGoal[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    thrustArea: '',
    title: '',
    description: '',
    uom: 'Percentage',
    target: '',
    weightage: ''
  });

  const totalWeightage = goals.reduce((sum, g) => sum + g.weightage, 0);
  const isValidWeightage = totalWeightage === 100;

  const handleAddGoal = () => {
    if (!formData.title || !formData.weightage || !formData.thrustArea) return;
    
    const newGoal: DraftGoal = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      weightage: parseInt(formData.weightage)
    };

    setGoals([...goals, newGoal]);
    setFormData({
      thrustArea: '',
      title: '',
      description: '',
      uom: 'Percentage',
      target: '',
      weightage: ''
    });
  };

  const handleCreateGoals = async () => {
    if (!user) return;
    setIsSubmitting(true);

    try {
      // Create goals one by one or batch if supported. 
      // Our API supports one-by-one right now.
      for (const goal of goals) {
        const response = await fetch('/api/goals', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.token}`
          },
          body: JSON.stringify({
            title: goal.title,
            description: goal.description,
            thrustArea: goal.thrustArea,
            uom: goal.uom,
            target: goal.target,
            weightage: goal.weightage
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to create goal');
        }
      }

      // After creation, submit them all to lock
      const submitResponse = await fetch('/api/goals/submit', {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${user.token}`
        },
      });

      if (!submitResponse.ok) {
        const errorData = await submitResponse.json();
        throw new Error(errorData.message || 'Failed to submit items');
      }

      alert('Goal sheet submitted successfully!');
      setGoals([]);
      navigate('/employee');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create Goal Sheet</h1>
          <p className="text-slate-500 font-medium">Define your objectives for the next performance cycle.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className={cn(
            "px-4 py-2 rounded-lg text-sm font-bold border flex items-center gap-2",
            isValidWeightage ? "bg-emerald-50 border-emerald-100 text-emerald-700" : "bg-amber-50 border-amber-100 text-amber-700"
          )}>
            {isValidWeightage ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            Total Weightage: {totalWeightage}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Thrust Area</label>
                <div className="relative">
                  <select 
                    value={formData.thrustArea}
                    onChange={(e) => setFormData({...formData, thrustArea: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none transition-all cursor-pointer"
                  >
                    <option value="">Select Area</option>
                    {thrustAreas.map(area => <option key={area} value={area}>{area}</option>)}
                  </select>
                  <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Goal Title</label>
                <input 
                  type="text"
                  placeholder="e.g., Increase Region A Sales"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Description</label>
              <textarea 
                rows={3}
                placeholder="Detailed explanation of the objective..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">UOM</label>
                <div className="relative">
                  <select 
                    value={formData.uom}
                    onChange={(e) => setFormData({...formData, uom: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none transition-all cursor-pointer"
                  >
                    {uomOptions.map(option => <option key={option} value={option}>{option}</option>)}
                  </select>
                  <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Target</label>
                <input 
                  type="text"
                  placeholder="e.g., 95% or 1M"
                  value={formData.target}
                  onChange={(e) => setFormData({...formData, target: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Weightage (%)</label>
                <input 
                  type="number"
                  placeholder="0 - 100"
                  value={formData.weightage}
                  onChange={(e) => setFormData({...formData, weightage: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="pt-4">
              <button 
                onClick={handleAddGoal}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-2"
              >
                <Plus size={20} />
                Add Goal to Sheet
              </button>
            </div>
          </div>
        </div>

        {/* Info/Validation Panel */}
        <div className="space-y-6">
          <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-white/20 rounded-lg">
                <Info size={20} />
              </div>
              <h3 className="font-bold">Goal Setting Rules</h3>
            </div>
            <ul className="space-y-3 text-sm font-medium text-blue-50">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-300 mt-1.5 shrink-0" />
                Total weightage must exactly equal 100%.
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-300 mt-1.5 shrink-0" />
                Minimum of 3 goals required per cycle.
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-300 mt-1.5 shrink-0" />
                Ensure targets are SMART (Specific, Measurable, Achievable, Relevant, Time-bound).
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
             <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
               <AlertCircle size={18} className="text-amber-500" />
               Validation Status
             </h3>
             <div className="space-y-3">
               <div className={cn(
                 "p-3 rounded-xl border flex items-center gap-3 transition-colors",
                 totalWeightage > 0 ? "border-blue-100 bg-blue-50/50" : "border-slate-100 bg-slate-50"
               )}>
                 <div className={cn("w-2 h-2 rounded-full", totalWeightage > 0 ? "bg-blue-600" : "bg-slate-300")} />
                 <span className="text-sm font-bold text-slate-700">Goals defined: {goals.length}</span>
               </div>

               <div className={cn(
                 "p-3 rounded-xl border flex items-center gap-3 transition-colors",
                 isValidWeightage ? "border-emerald-100 bg-emerald-50/50" : "border-red-50 bg-red-50/20"
               )}>
                 <div className={cn("w-2 h-2 rounded-full", isValidWeightage ? "bg-emerald-600" : "bg-red-400")} />
                 <span className="text-sm font-bold text-slate-700">Weightage Balanced</span>
               </div>
             </div>
          </div>
        </div>
      </div>

      {/* Draft Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Current Draft Goals</h3>
          <button 
            onClick={handleCreateGoals}
            disabled={!isValidWeightage || goals.length < 3 || isSubmitting}
            className="bg-slate-900 hover:bg-black disabled:bg-slate-200 text-white px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2"
          >
            {isSubmitting && <Loader2 className="animate-spin" size={16} />}
            Submit Goal Sheet
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-4">Thrust Area</th>
                <th className="px-6 py-4">Goal Details</th>
                <th className="px-6 py-4">UOM</th>
                <th className="px-6 py-4">Target</th>
                <th className="px-6 py-4 text-center">Weightage</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence>
                {goals.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-medium">
                      No goals added yet. Use the form above to start building your sheet.
                    </td>
                  </tr>
                ) : (
                  goals.map((goal) => (
                    <motion.tr 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={goal.id} 
                      className="group hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                          {goal.thrustArea}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-slate-900">{goal.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{goal.description}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-slate-600">{goal.uom}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold text-slate-900">{goal.target}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-block w-12 text-sm font-bold text-slate-900">
                          {goal.weightage}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => removeGoal(goal.id)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
