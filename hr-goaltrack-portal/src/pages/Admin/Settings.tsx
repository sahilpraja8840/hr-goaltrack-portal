import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, Database, Globe, Sliders } from 'lucide-react';

export default function Settings() {
  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Portal Settings</h1>
        <p className="text-slate-500 font-medium tracking-tight">Configure global system parameters, notification preferences, and security protocols.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <div className="space-y-1">
            {[
              { label: 'General', icon: SettingsIcon, active: true },
              { label: 'Notifications', icon: Bell, active: false },
              { label: 'Security', icon: Shield, active: false },
              { label: 'Database', icon: Database, active: false },
              { label: 'Advanced', icon: Sliders, active: false },
            ].map(item => (
              <button 
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${item.active ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-slate-500 hover:bg-white hover:text-slate-900'}`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
             <div>
                <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                   <Globe size={20} className="text-blue-500" />
                   System Configuration
                </h3>
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <div>
                         <p className="text-sm font-bold text-slate-900 tracking-tight">Current Weightage Total</p>
                         <p className="text-[10px] text-slate-400 font-medium">Must strictly equal 100% for approval.</p>
                      </div>
                      <span className="text-xs font-black px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg">LOCKED</span>
                   </div>
                   <div className="flex items-center justify-between border-t border-slate-50 pt-6">
                      <div>
                         <p className="text-sm font-bold text-slate-900 tracking-tight">Maintenance Mode</p>
                         <p className="text-[10px] text-slate-400 font-medium">Restricts all write operations globally.</p>
                      </div>
                      <button className="w-12 h-6 bg-slate-200 rounded-full relative p-1 transition-colors">
                         <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                      </button>
                   </div>
                   <div className="flex items-center justify-between border-t border-slate-50 pt-6">
                      <div>
                         <p className="text-sm font-bold text-slate-900 tracking-tight">Public Reporting</p>
                         <p className="text-[10px] text-slate-400 font-medium">Allow cross-department progress viewing.</p>
                      </div>
                      <button className="w-12 h-6 bg-blue-600 rounded-full relative p-1 transition-colors">
                         <div className="w-4 h-4 bg-white rounded-full shadow-sm translate-x-6" />
                      </button>
                   </div>
                </div>
             </div>

             <div className="pt-8 border-t border-slate-100">
                <h3 className="font-bold text-slate-900 mb-6">Language & Region</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Portal Language</label>
                      <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-500">
                         <option>English (US)</option>
                         <option>English (UK)</option>
                         <option>Spanish</option>
                         <option>French</option>
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Timezone</label>
                      <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-500">
                         <option>PST (UTC-8)</option>
                         <option>EST (UTC-5)</option>
                         <option>GMT (UTC+0)</option>
                         <option>IST (UTC+5:30)</option>
                      </select>
                   </div>
                </div>
             </div>
          </div>
          
          <div className="flex justify-end gap-3">
             <button className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">Discard</button>
             <button className="bg-slate-900 text-white px-8 py-2.5 rounded-xl text-sm font-bold hover:bg-black transition-all shadow-xl shadow-slate-200">Save Configuration</button>
          </div>
        </div>
      </div>
    </div>
  );
}
