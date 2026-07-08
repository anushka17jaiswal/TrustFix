export default function JobCard({ job, onAccept }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold">{job.service}</h2>

      <p className="mt-3">
        <strong>Customer:</strong> {job.customer}
      </p>

      <p>
        <strong>Address:</strong> {job.address}
      </p>

      <p>
        <strong>Time:</strong> {job.time}
      </p>

      <div className="flex gap-4 mt-6">
        <button
          onClick={onAccept}
          className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Accept
        </button>

        <button
          className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
        >
          Reject
        </button>
      </div>
    </div>
  );
}