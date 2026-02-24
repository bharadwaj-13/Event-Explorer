import React from 'react';
import { filterTypes } from '../constants/data';

const FilterTabs = ({ filterType, onFilterChange }) => (
  <div className="flex bg-slate-200/40 p-2 rounded-[2.5rem] backdrop-blur shadow-inner self-start">
    {filterTypes.map((type) => (
      <button
        key={type}
        onClick={() => onFilterChange(type)}
        className={`px-10 py-4 rounded-[2rem] text-sm font-black capitalize transition-all duration-300 ${
          filterType === type
            ? 'bg-white text-indigo-600 shadow-md scale-105'
            : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        {type}
      </button>
    ))}
  </div>
);

export default FilterTabs;