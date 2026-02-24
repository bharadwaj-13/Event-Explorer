import React from 'react';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { categoryThemes } from '../constants/data';

const EventCard = ({ event, isRegistered, onToggleRegistration }) => {
  const isUpcoming = event.date >= new Date();
  const theme = categoryThemes[event.category] || categoryThemes['Social Justice'];

  return (
    <div
      className={`group bg-white rounded-[3rem] border-2 transition-all duration-700 flex flex-col relative overflow-hidden ${
        isRegistered
          ? 'border-emerald-500 shadow-2xl shadow-emerald-100 scale-[1.03]'
          : `border-slate-50 hover:shadow-2xl hover:${theme.shadow} hover:${theme.border}`
      }`}
    >
      {/* Top accent bar */}
      <div className={`h-2.5 w-full ${theme.accent} transition-colors duration-500`} />

      <div className="p-10 flex flex-col h-full">
        {/* Header: category badge + status pill */}
        <div className="flex justify-between items-center mb-8">
          <span
            className={`${theme.bg} ${theme.text} px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest border ${theme.border} transition-colors duration-500`}
          >
            {event.category}
          </span>
          <span
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black tracking-tight ${
              isUpcoming ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-slate-100 text-slate-400'
            }`}
          >
            {isUpcoming ? 'ACTIVE' : 'PAST'}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-black text-slate-900 mb-6 leading-[1.15] group-hover:text-indigo-600 transition-colors duration-300">
          {event.title}
        </h3>

        {/* Date & Location */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center text-slate-700 font-bold text-sm gap-4">
            <div className={`p-2 rounded-lg ${theme.bg} ${theme.text}`}>
              <Calendar className="w-5 h-5" />
            </div>
            {event.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
          <div className="flex items-center text-slate-500 font-semibold text-sm gap-4">
            <div className="p-2 rounded-lg bg-slate-50 text-slate-400">
              <MapPin className="w-5 h-5" />
            </div>
            {event.location}
          </div>
        </div>

        {/* Description */}
        <div
          className={`rounded-[2rem] p-6 mb-10 flex-grow border-2 border-dashed ${theme.border} ${theme.bg} transition-colors duration-500`}
        >
          <p className="text-slate-600 text-base leading-relaxed font-medium italic">"{event.description}"</p>
        </div>

        {/* Register button */}
        <button
          onClick={() => onToggleRegistration(event.id)}
          className={`w-full py-6 rounded-2xl font-black text-xs tracking-[0.25em] uppercase transition-all active:scale-95 shadow-xl ${
            isRegistered
              ? 'bg-emerald-500 text-white shadow-emerald-200 ring-4 ring-emerald-500/20'
              : `bg-slate-900 text-white ${theme.button} shadow-slate-200`
          }`}
        >
          {isRegistered ? (
            <div className="flex items-center justify-center gap-3">
              <CheckCircle2 className="w-6 h-6" /> Confirmed ✅
            </div>
          ) : (
            'Secure My Spot'
          )}
        </button>
      </div>
    </div>
  );
};

export default EventCard;