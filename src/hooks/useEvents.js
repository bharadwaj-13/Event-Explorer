import { useState, useEffect, useMemo } from 'react';
import { englishContentMapping, locations, categories } from '../constants/data';

export const useEvents = (searchText, filterType) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/posts?_limit=20`
        );

        if (!response.ok) {
          throw new Error('Failed to reach the Global Event Registry');
        }

        const data = await response.json();

        const transformedEvents = data.map((post, index) => {
          const eventDate = new Date();
          const dayOffset =
            (index % 10) * (index % 2 === 0 ? 8 : -8);
          eventDate.setDate(eventDate.getDate() + dayOffset);

          const content =
            englishContentMapping[post.id] || {
              title: `Community Outreach Program ${post.id}`,
              desc:
                'Dedicated to improving local standards of living through direct action and collaborative community support.',
            };

          return {
            id: post.id,
            title: content.title,
            description: content.desc,
            date: eventDate,
            location: locations[index % locations.length],
            category: categories[index % categories.length],
            organizer: 'Global Impact NGO',
          };
        });

        setEvents(transformedEvents);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    const now = new Date();
    const query = searchText.toLowerCase().trim();

    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query);

      const isUpcoming = event.date >= now;

      if (!matchesSearch) return false;
      if (filterType === 'upcoming') return isUpcoming;
      if (filterType === 'past') return !isUpcoming;
      return true;
    });
  }, [events, searchText, filterType]);

  return { filteredEvents, loading, error };
};