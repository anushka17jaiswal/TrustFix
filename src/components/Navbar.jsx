import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <Link
        to="/"
        className="text-3xl font-bold text-blue-600"
      >
        TrustFix
      </Link>

      {/* Navigation */}
      <div className="flex items-center gap-8 font-medium">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>

        <Link to="/about" className="hover:text-blue-600">
          About
        </Link>

        <Link to="/booking" className="hover:text-blue-600">
          Book
        </Link>

        <Link to="/tracking" className="hover:text-blue-600">
          Track
        </Link>

        <Link to="/dashboard" className="hover:text-blue-600">
          My Bookings
        </Link>

        <Link to="/pro/login" className="hover:text-blue-600">
          Professional
        </Link>
      </div>

      {/* Customer Login */}
      <Link
        to="/login"
        className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition"
      >
        Login
      </Link>
    </nav>
  );
}