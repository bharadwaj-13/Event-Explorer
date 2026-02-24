import React from 'react';
import { Search } from 'lucide-react';

const EmptyState = ({ onReset }) => (
  <div className="flex flex-col items-center justify-center py-48 bg-white rounded-[4rem] border-4 border-dashed border-slate-100 shadow-inner">
    <div className="bg-slate-50 p-10 rounded-full mb-8">
      <Search className="text-slate-200 w-24 h-24" />
    </div>
    <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">No Events Found</h3>
    <p className="text-slate-400 text-lg font-bold mb-12 text-center max-w-sm">
      Try searching for "Environment", "Education", or "Healthcare" directly.
    </p>
    <button
      onClick={onReset}
      className="bg-indigo-600 text-white px-16 py-6 rounded-[2rem] font-black text-sm tracking-widest uppercase hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-100 hover:scale-105 active:scale-95"
    >
      Reset Search
    </button>
  </div>
);

export default EmptyState;