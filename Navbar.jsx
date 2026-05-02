import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-pink-500">
          Eventify
        </h1>

        <div className="flex gap-8 text-lg font-medium">
          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          <Link to="/contact">Contact</Link>
          <Link
            to="/login"
            className="bg-pink-500 text-white px-5 py-2 rounded-full"
          >
            Login
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;