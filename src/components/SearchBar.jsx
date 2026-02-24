import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ searchText, onSearchChange }) => (
  <div className="relative flex-grow group">
    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6 group-focus-within:text-indigo-600 transition-colors" />
    <input
      type="text"
      placeholder="Search title, category, or mission..."
      className="w-full pl-16 pr-8 py-6 bg-white border-2 border-slate-100 rounded-[2.5rem] focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all shadow-2xl shadow-slate-200/40 text-lg font-medium"
      value={searchText}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  </div>
);

export default SearchBar;