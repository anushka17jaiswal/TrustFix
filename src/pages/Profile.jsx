export default function Profile() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-[500px]">

        <h1 className="text-3xl font-bold mb-6">
          Professional Profile
        </h1>

        <img
          src="https://i.pravatar.cc/150?img=12"
          alt="profile"
          className="w-28 h-28 rounded-full mx-auto"
        />

        <h2 className="text-2xl font-bold text-center mt-4">
          Rahul Sharma
        </h2>

        <p className="text-center text-gray-500">
          AC Repair Specialist
        </p>

        <div className="mt-8 space-y-3">
          <p><strong>Experience:</strong> 6 Years</p>
          <p><strong>Rating:</strong> ⭐ 4.9</p>
          <p><strong>Completed Jobs:</strong> 342</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
        </div>

      </div>
    </div>
  );
}