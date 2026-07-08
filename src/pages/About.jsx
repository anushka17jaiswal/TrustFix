import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="max-w-6xl mx-auto px-8 py-20">

        <h1 className="text-5xl font-bold text-center text-blue-600">
          About TrustFix
        </h1>

        <p className="text-center text-gray-600 mt-6 text-lg max-w-3xl mx-auto">
          TrustFix is a smart home services platform that connects customers
          with trusted professionals for services like AC repair, plumbing,
          electrical work, home cleaning, painting, and more.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-blue-600">500+</h2>
            <p className="mt-2">Verified Professionals</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-blue-600">10,000+</h2>
            <p className="mt-2">Bookings Completed</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-blue-600">4.9 ⭐</h2>
            <p className="mt-2">Average Customer Rating</p>
          </div>

        </div>

      </section>

      <Footer />
    </div>
  );
}