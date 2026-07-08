import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import JobCard from "../components/JobCard";

export default function Dashboard() {
  const [jobRequests, setJobRequests] = useState([
    {
      id: 1,
      customer: "Anushka",
      service: "AC Repair",
      address: "Bilaspur",
      time: "3:00 PM",
    },
    {
      id: 2,
      customer: "Rahul",
      service: "Plumbing",
      address: "Raipur",
      time: "5:30 PM",
    },
  ]);

  const [activeJobs, setActiveJobs] = useState([]);
  const [online, setOnline] = useState(true);

  const acceptJob = (job) => {
    setActiveJobs([...activeJobs, job]);
    setJobRequests(jobRequests.filter((j) => j.id !== job.id));
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold mb-8">Professional Dashboard</h1>

      <section className="grid md:grid-cols-3 gap-6 mb-10">
        <DashboardCard title="Today's Jobs" value={activeJobs.length} />
        <DashboardCard title="Today's Earnings" value="₹2400" />
        <DashboardCard title="Rating" value="⭐4.9" />
      </section>
      <div className="bg-white rounded-2xl shadow-lg p-6 mt-8 flex items-center justify-between">
  <div>
    <h2 className="text-2xl font-bold">Availability</h2>
    <p className="text-gray-500">
      Toggle your availability for new jobs
    </p>
  </div>

  <button
    onClick={() => setOnline(!online)}
    className={`px-6 py-3 rounded-xl text-white font-semibold ${
      online
        ? "bg-green-600"
        : "bg-gray-600"
    }`}
  >
    {online ? "🟢 Online" : "⚫ Offline"}
  </button>
</div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
  Active Jobs
</h2>

<div className="grid md:grid-cols-2 gap-6">
  {activeJobs.length === 0 ? (
    <div className="bg-white rounded-xl p-6 shadow text-center text-gray-500">
      No active jobs.
    </div>
  ) : (
    activeJobs.map((job) => (
      <div
        key={job.id}
        className="bg-green-50 border border-green-300 rounded-xl p-6 shadow"
      >
        <h3 className="text-xl font-bold">{job.service}</h3>

        <p><strong>Customer:</strong> {job.customer}</p>
        <p><strong>Address:</strong> {job.address}</p>
        <p><strong>Time:</strong> {job.time}</p>

        <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
          Start Service
        </button>
      </div>
    ))
  )}
</div>
    </div>
  );
}