import React from 'react';
import { Globe } from 'lucide-react';

const LoadingScreen = () => (
  <div className="flex items-center justify-center min-h-screen bg-slate-50">
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
        <Globe className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-600 w-6 h-6" />
      </div>
      <p className="text-slate-600 font-bold animate-pulse tracking-wide">Syncing Impact Data...</p>
    </div>
  </div>
);

export default LoadingScreen;