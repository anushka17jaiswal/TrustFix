import { CheckCircle } from "lucide-react";

export default function Completed() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <div className="bg-white p-10 rounded-3xl shadow-xl text-center">

        <CheckCircle
          size={90}
          className="mx-auto text-green-600"
        />

        <h1 className="text-4xl font-bold mt-5">
          Service Completed
        </h1>

        <p className="mt-4 text-gray-500">
          Payment received successfully.
        </p>

        <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl">
          Back to Dashboard
        </button>

      </div>

    </div>
  );
}