export default function StepCard({ number, title, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition">
      <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto text-2xl font-bold">
        {number}
      </div>

      <h3 className="text-2xl font-bold mt-5">
        {title}
      </h3>

      <p className="text-gray-500 mt-3">
        {description}
      </p>
    </div>
  );
}