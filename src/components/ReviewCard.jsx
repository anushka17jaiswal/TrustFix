export default function ReviewCard({ name, review, rating }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
      <div className="flex items-center mb-4">
        <img
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2563eb&color=fff`}
          alt={name}
          className="w-14 h-14 rounded-full"
        />

        <div className="ml-4">
          <h3 className="font-bold">{name}</h3>
          <p className="text-yellow-500">⭐ {rating}</p>
        </div>
      </div>

      <p className="text-gray-600">
        "{review}"
      </p>
    </div>
  );
}