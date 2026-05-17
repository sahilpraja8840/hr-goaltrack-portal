import React, { useState } from 'react';
import { Bell, Search, ChevronDown, Rocket, Moon, Sun } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Role } from '../types';
import { NotificationPanel } from './NotificationPanel';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  role: Role;
  onRoleChange?: (role: Role) => void;
  onNotificationClick?: () => void;
}

const mockNotifications = [
  { id: '1', title: 'Goal Approved', message: 'Your Q2 objective: "Legacy Migration" was approved by James Wilson.', type: 'success' as const, time: '2 mins ago' },
  { id: '2', title: 'Action Required', message: 'The quarterly tracking window for Q2 closes in 48 hours.', type: 'warning' as const, time: '1 hour ago' },
  { id: '3', title: 'System Update', message: 'The portal will be down for maintenance on Saturday from 2AM to 4AM.', type: 'info' as const, time: '3 hours ago' },
];

export const Navbar: React.FC<NavbarProps> = ({ role, onRoleChange }) => {
  const { user, switchRole } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleRoleChange = (newRole: Role) => {
    if (onRoleChange) {
      onRoleChange(newRole);
    } else {
      switchRole(newRole);
    }
  };

  return (
    <header className="h-24 glass-dark border-b border-white/5 px-8 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-12 flex-1">
        <div className="relative max-w-lg w-full group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="ACCESS PROTOCOLS..." 
            className="w-full bg-white/5 border border-white/5 rounded-2xl py-3.5 pl-14 pr-16 text-[10px] font-black uppercase tracking-[0.2em] focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:bg-white/10 transition-all placeholder:text-slate-700 backdrop-blur-md text-white shadow-2xl"
          />
          <div className="absolute right-5 top-1/2 -translate-y-1/2 flex gap-1 pointer-events-none opacity-50 group-focus-within:opacity-100 transition-opacity">
            <span className="text-[9px] font-black text-slate-400 bg-white/5 px-2 py-0.5 rounded-lg border border-white/10">CMD</span>
            <span className="text-[9px] font-black text-slate-400 bg-white/5 px-2 py-0.5 rounded-lg border border-white/10">K</span>
          </div>
        </div>

        <div className="flex p-1.5 bg-black/40 rounded-2xl border border-white/5 shrink-0">
          {[
            { id: 'admin', label: 'Admin', icon: '⚡' },
            { id: 'manager', label: 'Manager', icon: '👥' },
            { id: 'employee', label: 'Personal', icon: '👤' }
          ].map((r) => (
            <button 
              key={r.id}
              onClick={() => handleRoleChange(r.id as Role)}
              className={cn(
                "px-5 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all flex items-center gap-2",
                role === r.id 
                  ? "bg-blue-600/90 text-white shadow-lg shadow-blue-600/20" 
                  : "text-slate-500 hover:text-white"
              )}
            >
              <span className="text-xs opacity-70">{r.icon}</span>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-10">
        <div className="flex items-center gap-3">
           <button 
             onClick={() => setIsDarkMode(!isDarkMode)}
             className="w-12 h-12 rounded-2xl flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all border border-transparent hover:border-white/5"
           >
             {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
           </button>

           <div className="relative">
             <button 
               onClick={() => setShowNotifications(!showNotifications)}
               className={cn(
                 "w-12 h-12 rounded-2xl flex items-center justify-center transition-all relative border",
                 showNotifications 
                  ? "bg-white/10 text-blue-400 border-white/10" 
                  : "text-slate-500 hover:text-white hover:bg-white/5 border-transparent hover:border-white/5"
               )}
             >
               <Bell size={18} />
               <span className="absolute top-3.5 right-3.5 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-dark-bg transition-transform animate-pulse" />
             </button>

             <NotificationPanel 
               notifications={mockNotifications} 
               isOpen={showNotifications} 
               onClose={() => setShowNotifications(false)} 
             />
           </div>
        </div>

        <div className="h-10 w-px bg-white/5" />

        <div className="flex items-center gap-5 cursor-pointer group">
          <div className="text-right hidden xl:block">
            <p className="text-sm font-black text-white tracking-tight leading-none mb-1 group-hover:text-blue-400 transition-colors uppercase">{user?.name || 'User Profile'}</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none opacity-60">{user?.department || role}</p>
          </div>
          <div className="relative">
             <div className="w-12 h-12 rounded-[1.25rem] bg-white/5 border border-white/10 shadow-2xl flex items-center justify-center font-bold overflow-hidden transition-all group-hover:scale-105 group-hover:border-blue-500/50">
               <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}`} 
                  alt="Profile"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
               />
             </div>
             <div className="absolute -bottom-1 -right-1 w-4.5 h-4.5 bg-emerald-500 rounded-full border-[3px] border-dark-bg shadow-sm" />
          </div>
          <ChevronDown size={14} className="text-slate-600 group-hover:text-white transition-colors" />
        </div>
      </div>
    </header>
  );
};
