export type Role = 'admin' | 'employee' | 'manager';

export type ViewType = 
  | 'dashboard' 
  | 'goals' 
  | 'quarterly' 
  | 'reports' 
  | 'audit-log'
  | 'settings'
  | 'emp-dashboard'
  | 'emp-create-goals'
  | 'emp-my-goals'
  | 'emp-quarterly'
  | 'emp-shared-goals'
  | 'emp-profile'
  | 'mgr-dashboard'
  | 'mgr-team-goals'
  | 'mgr-approvals'
  | 'mgr-checkins'
  | 'mgr-feedback';

export interface Goal {
  id: string;
  title: string;
  employee: string;
  progress: number;
  status: 'on-track' | 'at-risk' | 'completed' | 'delayed';
  dueDate: string;
  category: string;
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
}
