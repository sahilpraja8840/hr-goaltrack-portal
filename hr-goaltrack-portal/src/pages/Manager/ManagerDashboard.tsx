import React, { useEffect, useState } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  Tooltip,
  Legend
} from 'recharts';
import { 
  CheckSquare, 
  Users, 
  MessageCircle, 
  AlertTriangle,
  ArrowUpRight,
  ClipboardCheck,
  Search,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

interface TeamGoal {
  _id: string;
  title: string;
  status: string;
  progress?: number;
  employeeId: {
    _id: string;
    name: string;
    email: string;
    department: string;
  };
}

export default function ManagerDashboard() {
  const { user } = useAuth();
  const [teamGoals, setTeamGoals] = useState<TeamGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchTeamGoals = async () => {
      if (!user) return;
      try {
        const response = await fetch('/api/goals/team', {
          headers: { 'Authorization': `Bearer ${user.token}` }
        });
        if (response.ok) {
          setTeamGoals(await response.json());
        }
      } catch (err) {
        console.error("Failed to fetch team goals:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamGoals();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  // Calculate unique team members
  const teamMembersMap = new Map();
  teamGoals.forEach(goal => {
    const emp = goal.employeeId;
    if (!teamMembersMap.has(emp._id)) {
      teamMembersMap.set(emp._id, {
        id: emp._id,
        name: emp.name,
        role: emp.department || 'Employee',
        goals: [],
        seed: emp.name
      });
    }
    teamMembersMap.get(emp._id).goals.push(goal);
  });

  const teamMembersList = Array.from(teamMembersMap.values()).map(member => {
    const approvedGoals = member.goals.filter((g: any) => g.status === 'approved');
    const avgProgress = approvedGoals.length > 0 
      ? Math.round(approvedGoals.reduce((acc: number, g: any) => acc + (g.progress || 0), 0) / approvedGoals.length)
      : 0;
    
    return {
      ...member,
      progress: avgProgress,
      status: member.goals.some((g: any) => g.status === 'pending') ? 'Pending Review' : 'On Track'
    };
  });

  const filteredTeam = teamMembersList.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  const pendingApprovals = teamGoals.filter(g => g.status === 'pending').length;
  const avgTeamProgress = teamMembersList.length > 0 
    ? Math.round(teamMembersList.reduce((acc, m) => acc + m.progress, 0) / teamMembersList.length)
    : 0;

  const cards = [
    { label: 'Pending Approvals', value: pendingApprovals.toString(), icon: CheckSquare, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { label: 'Team Progress', value: `${avgTeamProgress}%`, icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
    { label: 'Core Team Size', value: teamMembersList.length.toString(), icon: ClipboardCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    { label: 'Critical Tasks', value: teamGoals.length.toString(), icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
  ];

  const pieData = [
    { name: 'Approved', value: teamGoals.filter(g => g.status === 'approved').length, color: '#10b981' },
    { name: 'Pending', value: pendingApprovals, color: '#f59e0b' },
    { name: 'Rejected', value: teamGoals.filter(g => g.status === 'rejected').length, color: '#ef4444' },
  ].filter(d => d.value > 0);

  if (pieData.length === 0) {
    pieData.push({ name: 'No Data', value: 1, color: '#f1f5f9' });
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2">MANAGEMENT TERMINAL</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]">
            Overseeing Performance Vectors • {user?.department.toUpperCase() || 'GENERAL'} COMMAND
          </p>
        </div>
        <div className="flex gap-4">
           <Link to="/mgr-approvals" className="bg-white text-black hover:bg-blue-500 hover:text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-2xl shadow-white/5 flex items-center gap-3 active:scale-95">
             <ClipboardCheck size={16} strokeWidth={3} />
             Review Queue
           </Link>
        </div>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-dark p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="font-black text-white uppercase tracking-widest text-xs">Structural Integrity</h3>
             <div className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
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
                   contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                 />
               </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-dark p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
          <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
            <h3 className="font-black text-white uppercase tracking-widest text-xs">Command Hierarchy</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" size={12} />
              <input 
                type="text" 
                placeholder="Scan..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-4 py-2 bg-white/5 border border-white/5 rounded-xl text-[10px] uppercase font-black tracking-widest outline-none w-24 focus:w-32 focus:border-blue-500/30 transition-all text-white placeholder:text-slate-700" 
              />
            </div>
          </div>
          <div className="space-y-6">
            {filteredTeam.map((member: any, idx: number) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + (idx * 0.05) }}
                key={member.id} 
                className="flex items-center gap-4 group"
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 overflow-hidden group-hover:border-blue-500/30 transition-all">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.seed}`} className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all" alt="" />
                  </div>
                  <div className={cn(
                    "absolute -bottom-1 -right-1 w-4 h-4 border-2 border-dark-bg rounded-full",
                    member.status === 'On Track' ? "bg-emerald-500" : "bg-amber-500"
                  )} />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-black text-white tracking-tight uppercase group-hover:text-blue-400 transition-colors">{member.name}</h4>
                  <div className="flex items-center gap-3 mt-1.5">
                    <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                       <div style={{ width: `${member.progress}%` }} className="h-full bg-blue-600 rounded-full" />
                    </div>
                    <span className="text-[10px] font-black text-slate-600 tracking-widest">{member.progress}%</span>
                  </div>
                </div>
                <button className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-blue-400 hover:bg-white/5 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                  <ArrowUpRight size={16} />
                </button>
              </motion.div>
            ))}
          </div>
          <Link to="/mgr-team-goals" className="w-full mt-10 py-5 text-[10px] font-black text-slate-600 hover:text-white hover:bg-white/5 rounded-[1.5rem] transition-all border border-dashed border-white/5 flex items-center justify-center uppercase tracking-[0.2em] group">
            Expansion Protocols
            <ArrowUpRight size={14} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
