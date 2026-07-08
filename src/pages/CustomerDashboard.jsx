import Navbar from "../components/Navbar";

export default function CustomerDashboard() {
  const bookings = [
    {
      id: "TF10245",
      service: "AC Repair",
      professional: "Rahul Sharma",
      status: "On The Way",
      date: "Today • 3:30 PM",
    },
    {
      id: "TF10246",
      service: "Home Cleaning",
      professional: "Priya Verma",
      status: "Completed",
      date: "5 July • 11:00 AM",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="max-w-6xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-8">
          My Bookings
        </h1>

        <div className="grid gap-6">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">
                    {booking.service}
                  </h2>

                  <p>Professional: {booking.professional}</p>

                  <p>{booking.date}</p>

                  <p className="mt-2">
                    Status:
                    <span className="ml-2 text-blue-600 font-semibold">
                      {booking.status}
                    </span>
                  </p>
                </div>

                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
                  Track
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}