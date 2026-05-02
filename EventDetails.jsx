import { useParams, useNavigate } from "react-router-dom";
import events from "../data/events";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = events.find(
    (item) => item.id === Number(id)
  );

  if (!event) {
    return <h1>Event Not Found</h1>;
  }

  const handleBookNow = () => {
    navigate("/booking");
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-96 object-cover rounded-xl"
      />

      <h1 className="text-4xl font-bold mt-6">
        {event.title}
      </h1>

      <p className="text-lg mt-3">{event.date}</p>

      <p className="text-2xl font-semibold text-pink-500 mt-3">
        ₹{event.price}
      </p>

      <button
        onClick={handleBookNow}
        className="mt-6 bg-pink-500 text-white px-8 py-3 rounded-full hover:bg-pink-600"
      >
        Book Now
      </button>
    </div>
  );
}

export default EventDetails;