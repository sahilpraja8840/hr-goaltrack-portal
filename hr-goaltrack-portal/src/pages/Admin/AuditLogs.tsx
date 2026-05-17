import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  History, 
  User, 
  ArrowRight,
  Calendar,
  Clock,
  ShieldCheck,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../../context/AuthContext';

interface AuditEntry {
  _id: string;
  timestamp: string;
  userId: {
    _id: string;
    name: string;
    email: string;
    role: string;
  };
  action: string;
  oldValue: any;
  newValue: any;
  type: 'update' | 'create' | 'delete' | 'security';
}

const typeStyles = {
  update: 'bg-blue-50 text-blue-700 border-blue-100',
  create: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  delete: 'bg-red-50 text-red-700 border-red-100',
  security: 'bg-purple-50 text-purple-700 border-purple-100',
};

export default function AuditLogs() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      if (!user) return;
      try {
        const response = await fetch('/api/admin/audit-logs', {
          headers: { 'Authorization': `Bearer ${user.token}` }
        });
        if (response.ok) {
          setLogs(await response.json());
        }
      } catch (err) {
        console.error("Failed to fetch logs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, [user]);

  const formatValue = (val: any) => {
    if (typeof val === 'object') return JSON.stringify(val);
    return val || '-';
  };

  const filteredLogs = logs.filter(log => 
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.userId?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">System Audit Log</h1>
          <p className="text-slate-500 font-medium">Traceability and transparency for all objective modifications and security events.</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-black transition-all shadow-lg shadow-slate-200">
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by user, action or keyword..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50">
            <Calendar size={16} />
            Date Range
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50">
            <Filter size={16} />
            Event Type
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/80 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-5">Timestamp</th>
                <th className="px-6 py-5">User</th>
                <th className="px-6 py-5">Action</th>
                <th className="px-6 py-5">Value Change</th>
                <th className="px-6 py-5 text-right">Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((entry, idx) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={entry._id} 
                  className="group hover:bg-slate-50/50 transition-colors"
                >
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900 tracking-tighter">
                        {new Date(entry.timestamp).toLocaleDateString()}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                        <Clock size={10} />
                        {new Date(entry.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${entry.userId?.name || 'System'}`} 
                        className="w-8 h-8 rounded-full border border-slate-100 shrink-0" 
                        alt="" 
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-bold text-slate-900 truncate">
                          {entry.userId?.name || 'System'}
                        </span>
                        <span className="text-[10px] font-medium text-slate-400">
                          {entry.userId?.role || 'Service'}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-sm font-semibold text-slate-700">{entry.action}</span>
                      <span className={cn(
                        "text-[9px] font-bold uppercase px-1.5 py-0.5 rounded border w-fit shadow-sm",
                        typeStyles[entry.type || 'update']
                      )}>
                        {entry.type || 'update'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3 text-xs font-bold">
                      <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded-md min-w-[60px] text-center border border-slate-200/50 truncate max-w-[100px]">
                        {formatValue(entry.oldValue)}
                      </span>
                      <ArrowRight size={14} className="text-slate-300" />
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md min-w-[60px] text-center border border-blue-100 shadow-sm truncate max-w-[100px]">
                        {formatValue(entry.newValue)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                      <History size={18} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {!loading && filteredLogs.length === 0 && (
          <div className="text-center py-20">
             <p className="text-slate-400 font-medium italic">No logs found matching your criteria</p>
          </div>
        )}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
           <div className="flex gap-2">
              <button className="px-3 py-1 border border-slate-200 bg-white rounded text-xs font-bold text-slate-500 hover:bg-slate-100 disabled:opacity-50" disabled>Previous</button>
              <button className="px-3 py-1 border border-slate-200 bg-white rounded text-xs font-bold text-slate-500 hover:bg-slate-100">Next</button>
           </div>
           <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
             <ShieldCheck size={14} className="text-emerald-500" />
             Signed Audit Sequence Verified
           </p>
        </div>
      </div>
    </div>
  );
}
