import React, { useState, useEffect } from 'react';
import { Search, Filter, MessageCircle, MoreVertical, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../../context/AuthContext';

interface TeamMember {
  id: string;
  name: string;
  goal: string;
  progress: number;
  status: string;
  seed: string;
  department: string;
}

export default function TeamGoals() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchTeam = async () => {
      if (!user) return;
      try {
        const response = await fetch('/api/goals/team', {
          headers: { 'Authorization': `Bearer ${user.token}` }
        });
        if (response.ok) {
          const data = await response.json();
          // Map backend goals to UI list
          const mapped = data.map((g: any) => ({
            id: g._id,
            name: g.employeeId.name,
            goal: g.title,
            progress: g.progress || 0,
            status: g.status === 'approved' ? 'On Track' : g.status === 'pending' ? 'Pending Review' : 'Rejected',
            seed: g.employeeId.name,
            department: g.employeeId.department
          }));
          setTeamMembers(mapped);
        }
      } catch (err) {
        console.error("Failed to fetch team:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, [user]);

  const filteredTeam = teamMembers.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.goal.toLowerCase().includes(search.toLowerCase())
  );

  const departments: string[] = Array.from(new Set(teamMembers.map(m => m.department)));

  if (loading && teamMembers.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Team Objectives</h1>
          <p className="text-slate-500 font-medium">Tracking and managing the collective goals of your direct reports.</p>
        </div>
        <div className="flex items-center gap-2">
           <div className="relative">
             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
             <input 
               type="text" 
               placeholder="Search team member..." 
               value={search}
               onChange={(e) => setSearch(e.target.value)}
               className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all w-64" 
             />
           </div>
           <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 transition-all">
             <Filter size={20} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {departments.length > 0 ? departments.slice(0, 4).map((dept) => (
          <div key={dept} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 font-black text-slate-400 tracking-tighter">
              {dept.substring(0, 1)}
            </div>
            <h4 className="font-bold text-slate-900">{dept}</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
              {teamMembers.filter(m => m.department === dept).length} Team Members
            </p>
          </div>
        )) : (
          <p className="text-sm text-slate-400 col-span-full text-center py-4">No active departments found.</p>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">
              <th className="px-8 py-5">Employee</th>
              <th className="px-8 py-5">Primary Goal</th>
              <th className="px-8 py-5">Progress</th>
              <th className="px-8 py-5">Status</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredTeam.map((member, idx) => (
              <motion.tr 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={member.id} 
                className="hover:bg-slate-50 transition-colors group"
              >
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.seed}`} className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200" alt="" />
                    <span className="text-sm font-bold text-slate-900">{member.name}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className="text-sm font-medium text-slate-600 line-clamp-1">{member.goal}</span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 max-w-[120px] h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${member.progress}%` }}
                        className={cn(
                          "h-full rounded-full transition-all duration-1000",
                          member.status === 'At Risk' ? "bg-amber-500" : 
                          member.status === 'Delayed' ? "bg-red-500" : "bg-blue-600"
                        )} 
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-900">{member.progress}%</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                   <span className={cn(
                     "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                     member.status === 'On Track' ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                     member.status === 'Pending Review' ? "bg-amber-50 text-amber-600 border border-amber-100" :
                     "bg-red-50 text-red-600 border border-red-100"
                   )}>
                     {member.status}
                   </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Message">
                      <MessageCircle size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
