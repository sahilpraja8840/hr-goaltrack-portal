import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Target, 
  CalendarCheck, 
  BarChart3, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  User,
  PlusCircle,
  Users,
  Briefcase,
  ClipboardCheck,
  MessageCircle,
  History
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Role } from '@/src/types';

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  role: Role;
  activeView?: string; // Kept for compatibility if needed, but using NavLink now
  onViewChange?: (view: any) => void;
}

const adminItems = [
  { id: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { id: '/reports', label: 'Reports', icon: BarChart3 },
  { id: '/audit-log', label: 'Audit Log', icon: History },
  { id: '/settings', label: 'Settings', icon: Settings },
];

const employeeItems = [
  { id: '/employee', label: 'Dashboard', icon: LayoutDashboard },
  { id: '/emp-create-goals', label: 'Create Goals', icon: PlusCircle },
  { id: '/emp-my-goals', label: 'My Goals', icon: Briefcase },
  { id: '/emp-quarterly', label: 'Quarterly Updates', icon: CalendarCheck },
  { id: '/emp-shared-goals', label: 'Shared Goals', icon: Users },
  { id: '/emp-profile', label: 'Profile', icon: User },
];

const managerItems = [
  { id: '/manager', label: 'Dashboard', icon: LayoutDashboard },
  { id: '/mgr-team-goals', label: 'Team Goals', icon: Users },
  { id: '/mgr-approvals', label: 'Approvals', icon: ClipboardCheck },
  { id: '/mgr-checkins', label: 'Check-ins', icon: CalendarCheck },
  { id: '/mgr-feedback', label: 'Feedback', icon: MessageCircle },
];

export const Sidebar: React.FC<SidebarProps> = ({ 
  isCollapsed, 
  setIsCollapsed,
  role 
}) => {
  const sidebarItems = role === 'admin' ? adminItems : (role === 'manager' ? managerItems : employeeItems);
  
  return (
    <motion.div 
      initial={false}
      animate={{ width: isCollapsed ? '80px' : '260px' }}
      className={cn(
        "h-screen glass-dark text-slate-400 flex flex-col border-r border-white/5 transition-all duration-300 ease-in-out sticky top-0 z-50",
      )}
    >
      <div className="p-8 flex items-center justify-between group cursor-default">
        {!isCollapsed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 font-black text-white text-xl overflow-hidden whitespace-nowrap"
          >
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 rotate-3 group-hover:rotate-0 transition-transform duration-500">
              <Target size={22} className="text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="tracking-tighter">GOAL<span className="text-blue-500 italic">SYNC</span></span>
              <span className="text-[8px] font-black text-blue-500/50 uppercase tracking-[0.3em]">Command Center</span>
            </div>
          </motion.div>
        )}
        {isCollapsed && (
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20">
            <Target size={22} className="text-white" />
          </div>
        )}
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          
          return (
            <NavLink
              key={item.id}
              to={item.id}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all group relative overflow-hidden",
                isActive 
                  ? "bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)] border border-white/10" 
                  : "hover:bg-white/5 hover:text-white"
              )}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div 
                      layoutId="active-nav-glow"
                      className="absolute -left-1 w-1 h-6 bg-blue-500 rounded-full"
                    />
                  )}
                  <Icon size={18} className={cn("shrink-0 transition-colors", isActive ? "text-blue-400" : "text-slate-500 group-hover:text-white")} />
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-[11px] font-bold whitespace-nowrap uppercase tracking-[0.2em]"
                    >
                      {item.label}
                    </motion.span>
                  )}
                  {isCollapsed && (
                    <div className="absolute left-full ml-6 px-3 py-2 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-2xl border border-white/10 backdrop-blur-xl">
                      {item.label}
                    </div>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5 space-y-4">
        {!isCollapsed && (
          <div className="p-4 glass-dark rounded-2xl border border-white/5 relative overflow-hidden group">
             <div className="flex items-center justify-between mb-2">
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Network Load</span>
                <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Stable</span>
             </div>
             <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: '0%' }}
                  animate={{ width: '45%' }}
                  transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                  className="h-full bg-blue-500 rounded-full"
                />
             </div>
             <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        )}
        <NavLink
          to="/login"
          className={cn(
            "flex items-center gap-3 px-4 py-3.5 rounded-2xl hover:bg-red-500/10 hover:text-red-500 transition-all group text-slate-500 relative"
          )}
        >
          <LogOut size={18} className="shrink-0" />
          {!isCollapsed && <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Exit Terminal</span>}
        </NavLink>

        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center py-4 text-slate-600 hover:text-blue-400 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
    </motion.div>
  );
};
