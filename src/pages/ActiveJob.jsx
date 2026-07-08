import { useNavigate } from "react-router-dom";

export default function ActiveJob() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-[500px]">

        <h1 className="text-3xl font-bold mb-6">
          Active Job
        </h1>

        <p><strong>Customer:</strong> Anushka</p>
        <p><strong>Service:</strong> AC Repair</p>
        <p><strong>Address:</strong> Bilaspur</p>
        <p><strong>Time:</strong> 3:00 PM</p>

        <button
          onClick={() => navigate("/completed")}
          className="mt-8 w-full bg-blue-600 text-white py-3 rounded-xl"
        >
          Complete Service
        </button>

      </div>
    </div>
  );
}