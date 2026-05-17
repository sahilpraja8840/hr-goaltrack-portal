import React from 'react';
import { User, Mail, MapPin, Building, Calendar, Shield, Edit3 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  
  if (!user) return null;

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Personal Profile</h1>
        <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
          <Edit3 size={16} />
          Edit Profile
        </button>
      </div>

      <div className="relative">
        <div className="h-40 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl" />
        <div className="absolute -bottom-12 left-8 flex items-end gap-6">
          <img 
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} 
            className="w-32 h-32 rounded-[2rem] bg-white p-2 border-4 border-white shadow-xl"
            alt="Profile"
          />
          <div className="pb-4">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">{user.name}</h2>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-1">{user.role} • {user.department || 'General'} Unit</p>
          </div>
        </div>
      </div>

      <div className="pt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
            <h3 className="font-bold text-slate-900 text-lg">Contact Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Mail size={12} /> Email Address
                </p>
                <p className="text-sm font-bold text-slate-900">{user.email}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <MapPin size={12} /> Work Location
                </p>
                <p className="text-sm font-bold text-slate-900">Headquarters, Floor 4</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Building size={12} /> Department
                </p>
                <p className="text-sm font-bold text-slate-900">{user.department || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Calendar size={12} /> Account ID
                </p>
                <p className="text-[10px] font-mono font-bold text-slate-500 truncate">{user._id}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-900 text-lg mb-6">Expertise & Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['Design Systems', 'React', 'Tailwind CSS', 'User Research', 'Product Strategy', 'Figma Mastery'].map(skill => (
                <span key={skill} className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold border border-slate-100">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-xl shadow-blue-100">
            <Shield className="text-blue-400 mb-4" size={32} />
            <h3 className="font-bold text-lg">System Access</h3>
            <p className="text-slate-400 text-xs font-medium mt-2 leading-relaxed">Your account is secured with multi-factor authentication and organization-level SSO.</p>
            <div className="mt-6 pt-6 border-t border-slate-800 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400 font-bold uppercase">Role</span>
                <span className="text-xs font-black bg-blue-600 px-2 py-1 rounded tracking-tighter">EMPLOYEE</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400 font-bold uppercase">Last Login</span>
                <span className="text-xs font-bold text-slate-200 tracking-tight">Today, 09:12 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
