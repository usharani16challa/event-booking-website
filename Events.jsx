import { useLocation } from "react-router-dom";
import EventCard from "../components/EventCard";
import events from "../data/events";

function Events() {
  const location = useLocation();

  const query = new URLSearchParams(location.search);

  const search = query.get("search")?.toLowerCase() || "";
  const category = query.get("category")?.toLowerCase() || "";

  let filteredEvents = events;

  // Search filter
  if (search) {
    filteredEvents = filteredEvents.filter((event) =>
      event.title.toLowerCase().includes(search)
    );
  }

  // Category filter
  if (category) {
    filteredEvents = filteredEvents.filter((event) =>
      event.title.toLowerCase().includes(category)
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8">
        {search
          ? `Search Results for "${search}"`
          : category
          ? `${category.toUpperCase()} Events`
          : "All Events"}
      </h1>

      {filteredEvents.length === 0 ? (
        <h2 className="text-xl">No events found</h2>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Events;