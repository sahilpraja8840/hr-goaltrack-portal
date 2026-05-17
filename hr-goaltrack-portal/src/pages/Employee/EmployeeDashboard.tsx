import React, { useEffect, useState } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { 
  Target, 
  Clock, 
  CheckCircle2, 
  Activity as ActivityIcon,
  Plus,
  TrendingUp,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

interface Goal {
  _id: string;
  title: string;
  status: 'pending' | 'approved' | 'rejected';
  weightage: number;
}

interface Achievement {
  _id: string;
  goalId: {
    _id: string;
    title: string;
  };
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  status: 'on-track' | 'delayed' | 'achieved' | 'behind';
  actual: string;
}

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      try {
        const [goalsRes, achievementsRes] = await Promise.all([
          fetch('/api/goals', {
            headers: { 'Authorization': `Bearer ${user.token}` }
          }),
          fetch('/api/goals/achievements/user', {
            headers: { 'Authorization': `Bearer ${user.token}` }
          })
        ]);

        if (goalsRes.ok) setGoals(await goalsRes.json());
        if (achievementsRes.ok) setAchievements(await achievementsRes.json());
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  // Calculate stats
  const totalGoals = goals.length;
  const pendingApproval = goals.filter(g => g.status === 'pending').length;
  const approvedGoals = goals.filter(g => g.status === 'approved').length;
  
  // Calculate average progress from achievements (if available)
  // For simplicity, let's say 'achieved' is 100%, 'on-track' is 75%, 'behind' is 50%, 'delayed' is 25%
  const statusToProgress = {
    'achieved': 100,
    'on-track': 75,
    'behind': 50,
    'delayed': 25
  };

  const currentQuarterAchievements = achievements.filter(a => a.quarter === 'Q1'); // Assuming Q1 for now
  const totalProgress = currentQuarterAchievements.reduce((acc, curr) => acc + (statusToProgress[curr.status] || 0), 0);
  const avgProgress = currentQuarterAchievements.length > 0 
    ? Math.round(totalProgress / currentQuarterAchievements.length) 
    : 0;

  const cards = [
    { label: 'Strategic Objectives', value: totalGoals.toString(), icon: Target, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { label: 'Evaluation Queue', value: pendingApproval.toString(), icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
    { label: 'Validated Milestones', value: approvedGoals.toString(), icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    { label: 'Performance Delta', value: `${avgProgress}%`, icon: TrendingUp, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
  ];

  // Pie chart data
  const pieData = [
    { name: 'Approved', value: approvedGoals, color: '#10b981' },
    { name: 'Pending', value: pendingApproval, color: '#f59e0b' },
    { name: 'Rejected', value: goals.filter(g => g.status === 'rejected').length, color: '#ef4444' },
  ].filter(d => d.value > 0);

  // Default pie if no goals
  if (pieData.length === 0) {
    pieData.push({ name: 'No Goals', value: 1, color: '#f1f5f9' });
  }

  // Line chart data - Group achievements by quarter
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
  const lineData = quarters.map(q => {
    const qAchievements = achievements.filter(a => a.quarter === q);
    const qProgress = qAchievements.reduce((acc, curr) => acc + (statusToProgress[curr.status] || 0), 0);
    return {
      name: q,
      progress: qAchievements.length > 0 ? Math.round(qProgress / qAchievements.length) : 0
    };
  });

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">
            HELLO, {user?.name.split(' ')[0]}
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]">
             System Status: <span className="text-emerald-500">Operational</span> • Cycle: Q2 2026
          </p>
        </div>
        <Link to="/emp-create-goals" className="bg-white text-black hover:bg-blue-500 hover:text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-2xl shadow-white/5 flex items-center gap-3 active:scale-95">
          <Plus size={16} strokeWidth={3} />
          New Objective
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
            key={card.label} 
            className="glass-dark p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-all group cursor-default"
          >
            <div className={cn("inline-flex p-4 rounded-2xl mb-6 transition-transform group-hover:scale-110 duration-500", card.bg, card.border, "border")}>
              <card.icon className={card.color} size={24} />
            </div>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">{card.label}</p>
            <p className="text-4xl font-black text-white tracking-tighter">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-dark p-8 rounded-[2.5rem] border border-white/5">
          <div className="flex items-center justify-between mb-10">
            <h3 className="font-black text-white uppercase tracking-widest text-xs">Vector Distribution</h3>
            <div className="flex gap-1">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
               <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
               <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-dark p-8 rounded-[2.5rem] border border-white/5">
          <div className="flex items-center justify-between mb-10">
            <h3 className="font-black text-white uppercase tracking-widest text-xs">Phasic Momentum</h3>
             <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">LIVE METRICS</span>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#475569', fontSize: 10, fontWeight: 900 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#475569', fontSize: 10, fontWeight: 900 }}
                />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="progress" 
                  stroke="#3b82f6" 
                  strokeWidth={4} 
                  dot={{ fill: '#3b82f6', strokeWidth: 0, r: 6 }}
                  activeDot={{ r: 8, stroke: '#fff', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-dark p-8 rounded-[2.5rem] border border-white/5">
        <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
          <h3 className="font-black text-white uppercase tracking-widest text-xs flex items-center gap-3">
             <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
             Telemetry: Recent Activity
          </h3>
          <button className="text-[10px] font-black text-slate-500 hover:text-white transition-colors uppercase tracking-widest">Archive View</button>
        </div>
        <div className="space-y-4">
          {goals.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-3xl">
              <p className="text-slate-600 font-bold uppercase tracking-widest text-xs">No active signals detected.</p>
            </div>
          ) : (
            goals.slice(0, 4).map((goal, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + (idx * 0.1) }}
                key={goal._id} 
                className="flex items-center gap-6 p-6 hover:bg-white/5 rounded-3xl transition-all group border border-transparent hover:border-white/5"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center shrink-0 group-hover:bg-blue-600/10 group-hover:border-blue-500/20 transition-all">
                  <ActivityIcon size={20} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-black text-white tracking-tight uppercase">{goal.title}</h4>
                    <span className={cn(
                      "text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-lg border",
                      goal.status === 'approved' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                      goal.status === 'pending' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                      "bg-red-500/10 text-red-400 border-red-500/20"
                    )}>
                      {goal.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                       <div style={{ width: `${goal.weightage}%` }} className="h-full bg-blue-600 rounded-full" />
                    </div>
                    <span className="text-[10px] font-black text-slate-600 tracking-widest">{goal.weightage}% WT</span>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
