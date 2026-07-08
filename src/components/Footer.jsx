import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-3xl font-bold text-blue-400">
            TrustFix
          </h2>

          <p className="mt-4 text-gray-300">
            Trusted professionals for all your home service needs.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <div className="flex flex-col gap-2">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/booking">Book Service</Link>
            <Link to="/tracking">Track Booking</Link>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact
          </h3>

          <p>Email: support@trustfix.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Available 24×7</p>
        </div>

      </div>

      <div className="border-t border-slate-700 py-5 text-center text-gray-400">
        ©️ 2026 TrustFix. All rights reserved.
      </div>
    </footer>
  );
}