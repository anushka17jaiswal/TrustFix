export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 hover:shadow-xl transition duration-300">
      <div className="text-5xl mb-4">{icon}</div>

      <h3 className="text-xl font-bold">{title}</h3>

      <p className="text-gray-500 mt-3">
        {description}
      </p>
    </div>
  );
}