import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  CheckCircle2, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../../context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [statsData, setStatsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;
      try {
        const response = await fetch('/api/admin/reports/stats', {
          headers: { 'Authorization': `Bearer ${user.token}` }
        });
        if (response.ok) {
          setStatsData(await response.json());
        }
      } catch (err) {
        console.error("Failed to fetch admin stats:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  const statCards = [
    { label: 'Strategic Coverage', value: statsData?.totalGoals || 0, icon: TrendingUp, color: 'text-blue-400', bg: 'bg-blue-500/10', trend: '+12%', positive: true },
    { label: 'Network Integrity', value: `${statsData?.completionRate || 0}%`, icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10', trend: '+5.4%', positive: true },
    { label: 'Buffer Operations', value: statsData?.pendingGoals || 0, icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-500/10', trend: '-2', positive: false },
    { label: 'Protocol Disruptions', value: statsData?.rejectedGoals || 0, icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-500/10', trend: '+18', positive: true },
  ];

  const chartData = [
    { name: 'Week 1', completed: 15, ongoing: 40 },
    { name: 'Week 2', completed: 25, ongoing: 35 },
    { name: 'Week 3', completed: 45, ongoing: 50 },
    { name: 'Week 4', completed: statsData?.totalGoals || 0, ongoing: statsData?.pendingGoals || 0 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2">SYSTEM COMMAND</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]">
            Global Objective Monitoring • Admin Root Access
          </p>
        </div>
        <button className="bg-white text-black hover:bg-emerald-500 hover:text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-2xl shadow-emerald-500/10 flex items-center gap-3 active:scale-95">
          <ArrowUpRight size={16} strokeWidth={3} />
          Export Core Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
            key={stat.label} 
            className="glass-dark p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-all relative overflow-hidden group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={cn("p-4 rounded-2xl border", stat.bg, stat.bg.replace('10', '20'))}>
                <stat.icon className={stat.color} size={24} />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-[10px] font-black px-3 py-1 rounded-full border shadow-xl",
                stat.positive ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
              )}>
                {stat.positive ? <ArrowUpRight size={12} strokeWidth={3} /> : <ArrowDownRight size={12} strokeWidth={3} />}
                {stat.trend}
              </div>
            </div>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-4xl font-black text-white tracking-tighter">{stat.value}</p>
            
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/5 overflow-hidden">
               <motion.div 
                 initial={{ x: '-100%' }}
                 animate={{ x: '0%' }}
                 transition={{ duration: 2, delay: 0.5, ease: "anticipate" }}
                 className={cn("h-full w-2/3 opacity-30", stat.color.replace('text', 'bg'))}
               />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-dark p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="font-black text-white uppercase tracking-widest text-xs mb-1">Global Performance Flux</h3>
              <p className="text-slate-600 text-[9px] font-bold uppercase tracking-widest">Real-time telemetry streams</p>
            </div>
            <select className="bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-widest focus:outline-none hover:bg-white/10 transition-all cursor-pointer">
              <option>Cycle: 30D</option>
              <option>Cycle: 90D</option>
              <option>Cycle: 365D</option>
            </select>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="6 6" vertical={false} stroke="rgba(255,255,255,0.03)" />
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
                   contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '11px', fontWeight: 900 }}
                   itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="completed" 
                  stroke="#3b82f6" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorCompleted)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="ongoing" 
                  stroke="#475569" 
                  strokeWidth={2}
                  strokeDasharray="8 8"
                  fill="transparent" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-dark p-8 rounded-[2.5rem] border border-white/5 shadow-2xl flex flex-col">
          <h3 className="font-black text-white uppercase tracking-widest text-xs mb-10 border-b border-white/5 pb-6">Protocol Audit Engine</h3>
          <div className="flex-1 flex flex-col items-center justify-center space-y-6 opacity-30 group hover:opacity-100 transition-all">
             <div className="relative">
                <Users className="text-white group-hover:text-blue-500 transition-colors" size={64} strokeWidth={1} />
                <div className="absolute inset-0 blur-2xl bg-blue-500/20 rounded-full" />
             </div>
             <div className="text-center">
                <p className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-2">Audit Stream Pending</p>
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">Awaiting signal synchronization</p>
             </div>
          </div>
          <button className="w-full mt-10 py-5 text-[10px] font-black text-slate-600 hover:text-white hover:bg-white/5 rounded-3xl transition-all border border-dashed border-white/5 uppercase tracking-[0.2em]">
            Access Raw Logs
          </button>
        </div>
      </div>
    </div>
  );
}
