import { Link } from "react-router-dom";

export default function ServiceCard({
  title,
  price,
  rating,
  image,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">

      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold">
          {title}
        </h2>

        <p className="text-yellow-500 mt-2">
          ⭐ {rating}
        </p>

        <p className="text-blue-600 font-bold mt-2">
          Starting ₹{price}
        </p>

        <Link
          to="/service/1"
          className="block text-center mt-5 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Book Now
        </Link>

      </div>

    </div>
  );
}