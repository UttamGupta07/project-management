 import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden">

    {/* Navbar */}
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        <div className="flex items-center gap-4">
          <img
            src="https://tse3.mm.bing.net/th/id/OIP.iyTZFS1v4vthCmRooji3EwHaCn?pid=Api&P=0&h=180"
            alt="logo"
            className="w-16 h-16 rounded-xl object-cover border-2 border-cyan-400"
          />
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              EduPortal
            </h1>
            <p className="text-gray-300 text-sm">
              Smart Project Management
            </p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <button onClick={() => navigate("/")} className="hover:text-cyan-300 transition">
            Home
          </button>

          <button onClick={() => navigate("/about")} className="hover:text-cyan-300 transition">
            About
          </button>

          <button onClick={() => navigate("/contact")} className="hover:text-cyan-300 transition">
            Contact
          </button>

          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 rounded-full border border-cyan-400 hover:bg-cyan-400 hover:text-black transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:scale-105 transition"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>

    {/* Hero */}
    <section className="max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">

      <div>
        <span className="bg-cyan-500/20 text-cyan-300 px-5 py-2 rounded-full text-sm">
          🚀 Modern MERN Project Platform
        </span>

        <h1 className="text-6xl font-extrabold mt-8 leading-tight">
          Manage Student
          <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            Projects Smarter
          </span>
        </h1>

        <p className="text-gray-300 text-lg mt-8 leading-8">
          Submit, review, approve and manage academic projects effortlessly.
          Built for students and teachers with a beautiful dashboard and
          seamless workflow.
        </p>

        <div className="flex gap-5 mt-10">
          <button
            onClick={() => navigate("/signup")}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 font-bold hover:scale-105 transition"
          >
            Create Account
          </button>

          <button
            onClick={() => navigate("/login")}
            className="px-8 py-4 rounded-xl border border-gray-400 hover:bg-white hover:text-black transition"
          >
            Login
          </button>
        </div>

        <div className="flex gap-10 mt-12">
          <div>
            <h2 className="text-3xl font-bold text-cyan-400">1000+</h2>
            <p className="text-gray-400">Projects</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-purple-400">500+</h2>
            <p className="text-gray-400">Students</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-pink-400">50+</h2>
            <p className="text-gray-400">Teachers</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -top-10 -left-10 w-48 h-48 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>

        <div className="absolute bottom-0 right-0 w-60 h-60 bg-purple-600 rounded-full blur-3xl opacity-20"></div>

        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
          alt="students"
          className="relative rounded-3xl shadow-2xl border border-white/20"
        />
      </div>
    </section>

    {/* Features */}
    <section className="max-w-7xl mx-auto px-8 py-20">

      <h2 className="text-center text-5xl font-bold mb-16">
        Why Choose
        <span className="text-cyan-400"> EduPortal?</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-10 hover:-translate-y-3 transition duration-300">
          <div className="text-6xl mb-6">📂</div>

          <h3 className="text-2xl font-bold mb-4">
            Easy Submission
          </h3>

          <p className="text-gray-300">
            Students can upload projects with descriptions, documentation and
            status tracking in seconds.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-10 hover:-translate-y-3 transition duration-300">
          <div className="text-6xl mb-6">🧑‍🏫</div>

          <h3 className="text-2xl font-bold mb-4">
            Teacher Dashboard
          </h3>

          <p className="text-gray-300">
            Review every submission, approve or reject projects and monitor
            student progress from one place.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-10 hover:-translate-y-3 transition duration-300">
          <div className="text-6xl mb-6">⚡</div>

          <h3 className="text-2xl font-bold mb-4">
            Fast & Secure
          </h3>

          <p className="text-gray-300">
            JWT authentication, role-based access and a responsive MERN
            architecture ensure reliability and security.
          </p>
        </div>

      </div>
    </section>

    {/* Statistics */}
    <section className="max-w-6xl mx-auto px-8 pb-24">
      <div className="grid md:grid-cols-4 gap-8">

        <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-8 text-center shadow-xl">
          <h1 className="text-5xl font-bold">500+</h1>
          <p className="mt-3">Students</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl p-8 text-center shadow-xl">
          <h1 className="text-5xl font-bold">50+</h1>
          <p className="mt-3">Teachers</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-8 text-center shadow-xl">
          <h1 className="text-5xl font-bold">1000+</h1>
          <p className="mt-3">Projects</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-8 text-center shadow-xl">
          <h1 className="text-5xl font-bold">100%</h1>
          <p className="mt-3">Success</p>
        </div>

      </div>
    </section>

    {/* CTA */}
    <section className="px-8 pb-24">
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-700 rounded-[40px] p-16 text-center shadow-2xl">

        <h2 className="text-5xl font-bold mb-6">
          Ready to Start?
        </h2>

        <p className="text-xl text-gray-100 mb-10">
          Join hundreds of students and teachers already managing projects
          efficiently.
        </p>

        <button
          onClick={() => navigate("/signup")}
          className="bg-white text-black px-10 py-4 rounded-xl font-bold hover:scale-105 transition"
        >
          Join EduPortal
        </button>

      </div>
    </section>

    {/* Footer */}
    <footer className="border-t border-white/10 py-10 text-center text-gray-400">
      <h2 className="text-3xl font-bold text-white mb-3">
        EduPortal
      </h2>

      <p>
        Built with ❤️ using MERN Stack | © 2026 All Rights Reserved
      </p>
    </footer>

  </div>
);

   
};

export default Home;