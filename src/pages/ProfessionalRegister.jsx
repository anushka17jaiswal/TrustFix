import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProfessionalRegister() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Navbar />

      <div className="flex-1 flex justify-center items-center px-6 py-10">

        <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-xl">

          <h1 className="text-4xl font-bold text-center text-blue-600">
            Join TrustFix
          </h1>

          <p className="text-center text-gray-500 mt-3">
            Become a Trusted Professional
          </p>

          <div className="mt-8 space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border rounded-xl p-3"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-xl p-3"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full border rounded-xl p-3"
            />

            <select className="w-full border rounded-xl p-3">
              <option>Choose Service</option>
              <option>AC Repair</option>
              <option>Electrician</option>
              <option>Plumber</option>
              <option>Cleaning</option>
              <option>Painting</option>
            </select>

            <input
              type="text"
              placeholder="City"
              className="w-full border rounded-xl p-3"
            />

            <input
              type="number"
              placeholder="Years of Experience"
              className="w-full border rounded-xl p-3"
            />

            <button
              onClick={() => navigate("/pro/login")}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 rounded-xl font-semibold"
            >
              Register
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </div>
  );
}