import { Search } from "lucide-react";
import Navbar from "../components/Navbar";
import FeatureCard from "../components/FeatureCard";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import ProfessionalCard from "../components/ProfessionalCard";
import ReviewCard from "../components/ReviewCard";
import StepCard from "../components/StepCard";

export default function Home() {
  const services = [
    "AC Repair",
    "Electrician",
    "Plumber",
    "Cleaning",
    "Painting",
    "Carpenter",
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
     <section className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
  <div className="max-w-7xl mx-auto px-8 py-24 grid md:grid-cols-2 gap-10 items-center">

    <div>
      <h1 className="text-6xl font-extrabold leading-tight">
        Trusted Home
        <br />
        Services at
        <br />
        Your Doorstep
      </h1>

      <p className="mt-6 text-xl text-blue-100">
        Book verified electricians, plumbers, cleaners and
        technicians in just a few clicks.
      </p>

      <div className="mt-8 flex gap-4">
        <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
          Book Now
        </button>

        <button className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-blue-600 transition">
          Learn More
        </button>
      </div>
    </div>

    <div className="flex justify-center">
      <img
        src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700"
        alt="Technician"
        className="rounded-3xl shadow-2xl"
      />
    </div>

  </div>
</section>

      {/* Services */}
     <section className="py-20 bg-slate-50">
  <div className="max-w-7xl mx-auto px-8">

    <h2 className="text-4xl font-bold text-center mb-12">
      Popular Services
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      <ServiceCard
        title="AC Repair"
        price="499"
        rating="4.9"
        image="https://images.pexels.com/photos/8961300/pexels-photo-8961300.jpeg"
      />

      <ServiceCard
        title="Plumbing"
        price="299"
        rating="4.8"
        image="https://images.pexels.com/photos/8486972/pexels-photo-8486972.jpeg"
      />

      <ServiceCard
        title="Electrician"
        price="399"
        rating="4.9"
        image="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg"
      />

    </div>

  </div>
</section>
<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-8">

    <h2 className="text-4xl font-bold text-center mb-12">
      Top Rated Professionals
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <ProfessionalCard
        name="Rahul Sharma"
        service="AC Repair"
        rating="4.9"
        experience="6"
        image="https://randomuser.me/api/portraits/men/32.jpg"
      />

      <ProfessionalCard
        name="Priya Verma"
        service="Cleaning"
        rating="4.8"
        experience="5"
        image="https://randomuser.me/api/portraits/women/44.jpg"
      />

      <ProfessionalCard
        name="Amit Patel"
        service="Plumber"
        rating="4.9"
        experience="8"
        image="https://randomuser.me/api/portraits/men/68.jpg"
      />

    </div>

  </div>
</section>
<section className="py-20 bg-blue-50">
  <div className="max-w-7xl mx-auto px-8">

    <h2 className="text-4xl font-bold text-center mb-12">
      How TrustFix Works
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <StepCard
        number="1"
        title="Choose a Service"
        description="Browse from a variety of trusted home services."
      />

      <StepCard
        number="2"
        title="Book Instantly"
        description="Select your preferred date and time in just a few clicks."
      />

      <StepCard
        number="3"
        title="Relax"
        description="Our verified professional arrives at your doorstep."
      />

    </div>

  </div>
</section>
<section className="py-20 bg-slate-100">
  <div className="max-w-7xl mx-auto px-8">

    <h2 className="text-4xl font-bold text-center mb-12">
      What Our Customers Say
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <ReviewCard
        name="Anushka"
        rating="5.0"
        review="Very professional service. The AC was repaired within an hour."
      />

      <ReviewCard
        name="Rishabh"
        rating="4.9"
        review="Easy booking process and excellent customer support."
      />

      <ReviewCard
        name="Prisha"
        rating="5.0"
        review="Highly recommend TrustFix. Fast and reliable professionals."
      />

    </div>

  </div>
</section>
<Footer />
    </div>
  );
}