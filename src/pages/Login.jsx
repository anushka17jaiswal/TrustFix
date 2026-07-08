import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-xl p-10 w-[420px] text-center">

          <h1 className="text-4xl font-bold text-blue-600">
            Welcome to TrustFix
          </h1>

          <p className="mt-3 text-gray-500">
            Choose how you want to continue
          </p>

          <button
            onClick={() => navigate("/dashboard")}
            className="w-full mt-8 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Continue as Customer
          </button>

          <button
            onClick={() => navigate("/pro/dashboard")}
            className="w-full mt-4 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
          >
            Continue as Professional
          </button>

        </div>
      </div>

      <Footer />
    </div>
  );
}