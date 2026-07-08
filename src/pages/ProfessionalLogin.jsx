import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProfessionalLogin() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md">

          <h1 className="text-4xl font-bold text-center text-blue-600">
            TrustFix Pro
          </h1>

          <p className="text-center text-gray-500 mt-3">
            Login to manage your service requests
          </p>

          <form className="mt-8 space-y-5">

            <div>
              <label className="font-semibold">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full mt-2 border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full mt-2 border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="button"
              onClick={() => navigate("/pro/dashboard")}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Login
            </button>

          </form>

          <p className="text-center text-gray-500 mt-6">
            New Professional?
          </p>

          <button
  type="button"
  onClick={() => navigate("/pro/register")}
  className="w-full mt-3 border border-blue-600 text-blue-600 py-3 rounded-xl hover:bg-blue-50 transition"
>
  Register as Professional
</button>
        </div>
      </div>

      <Footer />
    </div>
  );
}