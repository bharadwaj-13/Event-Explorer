import React, { useState } from 'react';
import { useEvents } from './hooks/useEvents';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import EventCard from './components/EventCard';
import EmptyState from './components/EmptyState';
import Footer from './components/Footer';

const App = () => {
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [registeredIds, setRegisteredIds] = useState(new Set());

  const { filteredEvents, loading, error } = useEvents(searchText, filterType);

  const toggleRegistration = (eventId) => {
    setRegisteredIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(eventId)) {
        newSet.delete(eventId);
      } else {
        newSet.add(eventId);
      }
      return newSet;
    });
  };

  const handleReset = () => {
    setSearchText('');
    setFilterType('all');
  };

  if (loading) return <LoadingScreen />;

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <p className="text-rose-500 font-bold text-lg">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      <Navbar
        registeredCount={registeredIds.size}
        searchText={searchText}
        onSearchChange={setSearchText}
        filterType={filterType}
        onFilterChange={setFilterType}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero text */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight leading-none">Find Your Purpose.</h2>
          <p className="text-xl text-slate-500 leading-relaxed font-medium">
            Search by keyword or category. Each color represents a specific impact area.
          </p>
        </div>

        {/* Event grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isRegistered={registeredIds.has(event.id)}
                onToggleRegistration={toggleRegistration}
              />
            ))}
          </div>
        ) : (
          <EmptyState onReset={handleReset} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;