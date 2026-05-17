import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { Download, FileText, TrendingUp, Users, CheckCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '@/src/lib/utils';

interface DeptStat {
  name: string;
  planned: number;
  actual: number;
}

export default function Reports() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  const [deptStats, setDeptStats] = useState<DeptStat[]>([]);

  useEffect(() => {
    const fetchReports = async () => {
      if (!user) return;
      try {
        const [statsRes, deptRes] = await Promise.all([
          fetch('/api/admin/reports/stats', { headers: { 'Authorization': `Bearer ${user.token}` } }),
          fetch('/api/goals/team', { headers: { 'Authorization': `Bearer ${user.token}` } }) // Reusing this for demo data logic
        ]);

        if (statsRes.ok) setStats(await statsRes.json());
        
        // Mocking departmental aggregation since backend doesn't have it yet
        // In a real app we'd have /api/admin/reports/departmental
        const exampleDeptData = [
          { name: 'Engineering', planned: 90, actual: 85 },
          { name: 'Product', planned: 85, actual: 88 },
          { name: 'Design', planned: 80, actual: 75 },
          { name: 'Marketing', planned: 75, actual: 70 },
          { name: 'Sales', planned: 95, actual: 100 },
        ];
        setDeptStats(exampleDeptData);

      } catch (err) {
        console.error("Failed to fetch reports:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, [user]);

  const COLORS = ['#2563eb', '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e'];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  const cards = [
    { label: 'Org-wide Progress', value: `${stats?.completionRate || 0}%`, change: '+5.2%', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Goals', value: stats?.totalGoals || 0, change: '+12', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Approved Rate', value: `${stats?.totalGoals ? Math.round((stats.approvedGoals / stats.totalGoals) * 100) : 0}%`, change: '+1.5%', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Enterprise Analytics & Reports</h1>
          <p className="text-slate-500 font-medium">Global organizational performance metrics and achievement trends.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-50 flex items-center gap-2 shadow-sm">
             <FileText size={18} />
             Export PDF
           </button>
           <button className="bg-slate-900 text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-black flex items-center gap-2 shadow-xl shadow-slate-200">
             <Download size={18} />
             Download CSV
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map(stat => (
          <div key={stat.label} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
             <div className="flex items-center justify-between mb-4">
               <div className={cn("p-3 rounded-2xl", stat.bg)}>
                  <stat.icon className={stat.color} size={24} />
               </div>
               <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{stat.change}</span>
             </div>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
             <h3 className="text-3xl font-black text-slate-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-8 border-b border-slate-50 pb-4">Departmental Performance Comparison</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={deptStats}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="planned" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Target" />
                    <Bar dataKey="actual" fill="#2563eb" radius={[4, 4, 0, 0]} name="Achievement" />
                 </BarChart>
              </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-8 border-b border-slate-50 pb-4">Goal Status Distribution</h3>
            <div className="h-[350px] flex items-center justify-center relative">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                     <Pie 
                        data={[
                          { name: 'Pending', value: stats?.pendingGoals || 0 },
                          { name: 'Approved', value: stats?.approvedGoals || 0 },
                          { name: 'Rejected', value: stats?.rejectedGoals || 0 },
                        ].filter(d => d.value > 0)} 
                        innerRadius={80} 
                        outerRadius={120} 
                        paddingAngle={5} 
                        dataKey="value"
                        stroke="none"
                     >
                        {[0,1,2].map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                     </Pie>
                     <Tooltip />
                  </PieChart>
               </ResponsiveContainer>
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-black text-slate-900">{stats?.totalGoals || 0}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Goals</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
