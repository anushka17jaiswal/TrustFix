import { CheckCircle, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Confirmation() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="max-w-4xl mx-auto py-12 px-6">

        <div className="bg-white rounded-3xl shadow-xl p-10 text-center">

          <CheckCircle
            size={90}
            className="mx-auto text-green-500"
          />

          <h1 className="text-4xl font-bold mt-6">
            Booking Confirmed!
          </h1>

          <p className="text-gray-500 mt-3">
            Your service has been booked successfully.
          </p>

          <div className="bg-slate-100 rounded-2xl p-6 mt-8 text-left">

            <p className="mb-3">
              <strong>Booking ID:</strong> TF10245
            </p>

            <p className="mb-3">
              <strong>Service:</strong> AC Repair
            </p>

            <p className="mb-3">
              <strong>Professional:</strong> Rahul Sharma
            </p>

            <p className="mb-3">
              <strong>Arrival Time:</strong> Today • 3:30 PM
            </p>

            <p>
              <strong>Status:</strong>
              <span className="text-green-600 font-semibold ml-2">
                Confirmed
              </span>
            </p>

          </div>

          <button
            onClick={() => navigate("/tracking")}
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl flex items-center gap-2 mx-auto"
          >
            Track Booking
            <ArrowRight size={20} />
          </button>

        </div>

      </div>

      <Footer />
    </div>
  );
}