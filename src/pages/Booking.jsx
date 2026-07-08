import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Booking() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="max-w-4xl mx-auto py-12 px-6">

        <div className="bg-white rounded-3xl shadow-xl p-8">

          <h1 className="text-4xl font-bold mb-8">
            Book Your Service
          </h1>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="font-semibold">
                Select Date
              </label>

              <input
                type="date"
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            <div>
              <label className="font-semibold">
                Select Time
              </label>

              <select className="w-full mt-2 border rounded-xl p-3">
                <option>9:00 AM</option>
                <option>11:00 AM</option>
                <option>2:00 PM</option>
                <option>5:00 PM</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="font-semibold">
                Address
              </label>

              <textarea
                rows="3"
                className="w-full mt-2 border rounded-xl p-3"
                placeholder="Enter your address..."
              />
            </div>

            <div>
              <label className="font-semibold">
                Phone Number
              </label>

              <input
                type="text"
                className="w-full mt-2 border rounded-xl p-3"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            <div>
              <label className="font-semibold">
                Payment Method
              </label>

              <select className="w-full mt-2 border rounded-xl p-3">
                <option>Cash on Service</option>
                <option>UPI</option>
                <option>Credit / Debit Card</option>
              </select>
            </div>

          </div>

          <button
            onClick={() => navigate("/confirmation")}
            className="w-full mt-10 bg-blue-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-blue-700"
          >
            Confirm Booking
          </button>

        </div>

      </div>

      <Footer />
    </div>
  );
}