import { Link } from "react-router-dom";

export default function ProfessionalCard({
  name,
  service,
  rating,
  experience,
  image,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">

      <img
        src={image}
        alt={name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h2 className="text-2xl font-bold">{name}</h2>

        <p className="text-gray-500 mt-1">{service}</p>

        <p className="mt-3">⭐ {rating}</p>

        <p>{experience} Years Experience</p>

        <Link
          to="/service/1"
          className="block text-center mt-5 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          View Profile
        </Link>

      </div>

    </div>
  );
}