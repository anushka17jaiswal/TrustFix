import {
  CheckCircle,
  Circle,
  Truck,
  Home,
} from "lucide-react";

export default function Tracking() {

 const steps = [
  {
    title: "Booking Confirmed",
    done: true,
  },
  {
    title: "Professional Assigned",
    done: true,
  },
  {
    title: "Professional Accepted",
    done: true,
  },
  {
    title: "On The Way",
    done: false,
  },
  {
    title: "Service Started",
    done: false,
  },
  {
    title: "Completed",
    done: false,
  },
];

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">

      <div className="bg-white rounded-3xl shadow-xl p-10 w-[600px]">

        <h1 className="text-4xl font-bold mb-8">
          Track Booking
        </h1>

        {steps.map((step) => (
  <div
    key={step.title}
    className="flex items-center gap-4 mb-5"
  >
    <div
      className={`w-5 h-5 rounded-full ${
        step.done ? "bg-green-500" : "bg-gray-300"
      }`}
    />

    <p className="text-lg">{step.title}</p>
  </div>
))}

        <div className="mt-10 bg-blue-50 rounded-xl p-5">

          <div className="flex items-center gap-3">

            <Truck className="text-blue-600" />

            <p>
              Technician is expected in
              <strong> 20 minutes</strong>.
            </p>

          </div>

          <div className="flex items-center gap-3 mt-4">

            <Home className="text-blue-600" />

            <p>
              Address: Sector 21, Bilaspur
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}