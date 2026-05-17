import React from 'react';
import { Bell, Check, Info, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning';
  time: string;
}

interface NotificationPanelProps {
  notifications: Notification[];
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ notifications, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/5" onClick={onClose} />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20, x: 20 }}
            className="absolute top-16 right-8 w-80 bg-white border border-slate-200 rounded-[2rem] shadow-2xl z-50 overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Bell size={18} className="text-blue-600" />
                Live Feed
              </h3>
              <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                {notifications.length} NEW
              </span>
            </div>
            
            <div className="max-h-[400px] overflow-y-auto divide-y divide-slate-50">
              {notifications.map((n) => (
                <div key={n.id} className="p-5 hover:bg-slate-50 transition-colors group cursor-pointer">
                  <div className="flex gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                      n.type === 'success' ? "bg-emerald-50 text-emerald-600" :
                      n.type === 'warning' ? "bg-amber-50 text-amber-600" :
                      "bg-blue-50 text-blue-600"
                    )}>
                      {n.type === 'success' ? <Check size={18} /> : 
                       n.type === 'warning' ? <AlertTriangle size={18} /> : 
                       <Info size={18} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-900">{n.title}</p>
                      <p className="text-[11px] text-slate-500 font-medium mt-1 leading-relaxed">{n.message}</p>
                      <p className="text-[9px] font-bold text-slate-400 mt-2 uppercase tracking-widest">{n.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full py-4 bg-slate-50 text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-100 transition-colors">
              Clear All Activities
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
