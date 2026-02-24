import React from 'react';
import { Users, CheckCircle2, Search } from 'lucide-react';
import { filterTypes } from '../constants/data';

const Navbar = ({ registeredCount, searchText, onSearchChange, filterType, onFilterChange }) => (
  <nav className="bg-white/90 backdrop-blur-xl border-b sticky top-0 z-30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-20 items-center gap-6">

        {/* Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-200">
            <Users className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-slate-900 tracking-tight text-nowrap">IMPACT CONNECT</span>
            <span className="text-[10px] font-bold text-indigo-500 tracking-widest uppercase">Volunteer Management</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative flex-grow group max-w-xl">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-indigo-600 transition-colors" />
          <input
            type="text"
            placeholder="Search title, category, or mission..."
            className="w-full pl-13 pr-6 py-3 bg-white border-2 border-slate-100 rounded-[2.5rem] focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm text-sm font-medium"
            value={searchText}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex bg-slate-100 p-1.5 rounded-[2.5rem] shadow-inner shrink-0">
          {filterTypes.map((type) => (
            <button
              key={type}
              onClick={() => onFilterChange(type)}
              className={`px-6 py-2.5 rounded-[2rem] text-sm font-black capitalize transition-all duration-300 ${
                filterType === type
                  ? 'bg-white text-indigo-600 shadow-md scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Confirmed badge */}
        <div className="bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-2xl flex items-center gap-2 shrink-0">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span className="text-emerald-700 font-bold text-sm tracking-tight">{registeredCount} Confirmed</span>
        </div>

      </div>
    </div>
  </nav>
);

export default Navbar;