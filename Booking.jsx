import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Booking() {
  const [name, setName] = useState("");
  const [tickets, setTickets] = useState("");
  const navigate = useNavigate();

  const handleBooking = (e) => {
    e.preventDefault();

    const booking = {
      name,
      tickets,
      event: "Music Concert",
      bookingId: Date.now(),
      date: new Date().toLocaleString(),
    };

    localStorage.setItem(
      "booking",
      JSON.stringify(booking)
    );

    alert("Booking Confirmed 🎉");
    navigate("/bookings");
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Book Ticket</h1>

      <form onSubmit={handleBooking} className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-3 w-full"
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="No of Tickets"
          className="border p-3 w-full"
          onChange={(e) => setTickets(e.target.value)}
          required
        />

        <button className="bg-pink-500 text-white px-6 py-3 rounded">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default Booking;