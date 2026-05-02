import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import EventCard from "../components/EventCard";
import events from "../data/events";

function Home() {
  const navigate = useNavigate();

  // Show first 12 trending events
  const featuredEvents = events.slice(0, 12);

  // Search function
  const handleSearch = (value) => {
    navigate(`/events?search=${value}`);
  };

  // Category click
  const goCategory = (category) => {
    navigate(`/events?category=${category}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* Search Bar */}
      <section className="max-w-7xl mx-auto px-6 -mt-10 relative z-10">
        <SearchBar onSearch={handleSearch} />
      </section>

      {/* Browse Categories */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold text-center mb-8">
          Browse Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div
            onClick={() => goCategory("music")}
            className="bg-pink-500 text-white p-6 rounded-2xl text-center font-semibold cursor-pointer hover:scale-105 duration-300"
          >
            🎵 Music
          </div>

          <div
            onClick={() => goCategory("cricket")}
            className="bg-blue-500 text-white p-6 rounded-2xl text-center font-semibold cursor-pointer hover:scale-105 duration-300"
          >
            🏏 Sports
          </div>

          <div
            onClick={() => goCategory("theatre")}
            className="bg-purple-500 text-white p-6 rounded-2xl text-center font-semibold cursor-pointer hover:scale-105 duration-300"
          >
            🎭 Theatre
          </div>

          <div
            onClick={() => goCategory("comedy")}
            className="bg-green-500 text-white p-6 rounded-2xl text-center font-semibold cursor-pointer hover:scale-105 duration-300"
          >
            😂 Comedy
          </div>

        </div>
      </section>

      {/* Trending Events */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">
            Trending Events
          </h2>

          <button
            onClick={() => navigate("/events")}
            className="text-pink-500 font-semibold"
          >
            View All
          </button>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-3xl p-10 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready For Your Next Experience?
          </h2>

          <p className="mb-6 text-lg">
            Book concerts, sports, theatre and more.
          </p>

          <button
            onClick={() => navigate("/events")}
            className="bg-white text-black px-8 py-3 rounded-full font-semibold"
          >
            Explore Events
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;