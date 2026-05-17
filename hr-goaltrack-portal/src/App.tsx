import React from 'react';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <div className="selection:bg-blue-100 selection:text-blue-900 min-h-screen">
      <AppRoutes />
    </div>
  );
}
