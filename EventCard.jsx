import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="event-card">
      <img src={event.image} alt={event.title} className="w-full h-40 object-cover rounded-t-lg" />
      <div className="p-4">
        <h2 className="text-2xl font-semibold">{event.title}</h2>
        <p className="text-gray-600">{event.date}</p>
        <p className="text-gray-800 font-bold">₹{event.price}</p>
        <Link to={`/event/${event.id}`} className="mt-4 inline-block bg-purple-600 text-white py-2 px-4 rounded-full">View Details</Link>
      </div>
    </div>
  );
}

export default EventCard;