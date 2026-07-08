import { Star, ShieldCheck, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ServiceDetails() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="max-w-6xl mx-auto p-8">

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

          <img
            src="https://images.pexels.com/photos/8961300/pexels-photo-8961300.jpeg"
            alt="AC Repair"
            className="w-full h-full object-cover"
          />

          <div className="p-8">

            <h1 className="text-4xl font-bold">
              AC Repair Service
            </h1>

            <div className="flex items-center mt-4">
              <Star className="text-yellow-500 fill-yellow-500" />
              <span className="ml-2 text-lg">
                4.9 (1,284 Reviews)
              </span>
            </div>

            <div className="flex items-center mt-5">
              <ShieldCheck className="text-green-600" />
              <span className="ml-3">
                Verified Professional
              </span>
            </div>

            <div className="flex items-center mt-4">
              <Clock className="text-blue-600" />
              <span className="ml-3">
                Available Today
              </span>
            </div>

            <h2 className="text-3xl font-bold text-blue-600 mt-8">
              ₹499
            </h2>

            <ul className="mt-6 space-y-2 text-gray-600">
              <li>✔ Split AC Repair</li>
              <li>✔ Window AC Repair</li>
              <li>✔ Gas Refill</li>
              <li>✔ Cooling Issues</li>
              <li>✔ 30-Day Service Warranty</li>
            </ul>

            <button
              onClick={() => navigate("/booking")}
              className="w-full mt-8 bg-blue-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition"
            >
              Book Appointment
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </div>
  );
}