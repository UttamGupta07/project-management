import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">
            About Project Management System
          </h1>

          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            A modern platform that connects students and teachers for
            seamless project submission, review, approval, and management.
          </p>
        </div>
      </div>

      {/* About */}
      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="bg-white rounded-2xl shadow-lg p-10">

          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            📖 Project Overview
          </h2>

          <p className="text-gray-600 leading-8 text-lg">
            The Student Project Management System is designed to simplify the
            interaction between students and teachers. Students can submit
            projects to their assigned teachers, while teachers can review,
            approve, or reject them from their personalized dashboard.
          </p>

        </div>

        {/* Features */}

        <div className="mt-16">

          <h2 className="text-3xl font-bold text-center mb-10">
            ✨ Key Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">👨‍🎓</div>

              <h3 className="text-xl font-bold mb-3">
                Student Dashboard
              </h3>

              <p className="text-gray-600">
                Submit projects, view project status, and manage your
                submissions from one place.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">👨‍🏫</div>

              <h3 className="text-xl font-bold mb-3">
                Teacher Dashboard
              </h3>

              <p className="text-gray-600">
                Review submitted projects, approve or reject them, and keep
                track of project progress.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">🔐</div>

              <h3 className="text-xl font-bold mb-3">
                Secure Authentication
              </h3>

              <p className="text-gray-600">
                JWT-based authentication ensures secure login and role-based
                access for teachers and students.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">📂</div>

              <h3 className="text-xl font-bold mb-3">
                Project Tracking
              </h3>

              <p className="text-gray-600">
                Track every project's status including Pending, Approved,
                and Rejected.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">⚡</div>

              <h3 className="text-xl font-bold mb-3">
                Fast & Responsive
              </h3>

              <p className="text-gray-600">
                Built with React and Tailwind CSS for a smooth and responsive
                user experience.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">📊</div>

              <h3 className="text-xl font-bold mb-3">
                Dashboard Analytics
              </h3>

              <p className="text-gray-600">
                View total submitted, approved, and rejected projects with
                dashboard summary cards.
              </p>
            </div>

          </div>

        </div>

        {/* Technologies */}

        <div className="mt-20 bg-white rounded-2xl shadow-lg p-10">

          <h2 className="text-3xl font-bold mb-8 text-center">
            🛠 Technologies Used
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-blue-50 rounded-xl p-6 text-center">
              <h3 className="font-bold text-xl mb-2">Frontend</h3>
              <p>React.js</p>
              <p>Tailwind CSS</p>
              <p>Axios</p>
            </div>

            <div className="bg-green-50 rounded-xl p-6 text-center">
              <h3 className="font-bold text-xl mb-2">Backend</h3>
              <p>Node.js</p>
              <p>Express.js</p>
              <p>JWT Authentication</p>
            </div>

            <div className="bg-purple-50 rounded-xl p-6 text-center">
              <h3 className="font-bold text-xl mb-2">Database</h3>
              <p>MongoDB</p>
              <p>Mongoose</p>
            </div>

          </div>

        </div>

        {/* Mission */}

        <div className="mt-20 bg-gradient-to-r from-indigo-700 to-blue-600 rounded-2xl shadow-lg p-12 text-white text-center">

          <h2 className="text-4xl font-bold mb-6">
            🎯 Our Mission
          </h2>

          <p className="text-lg leading-8 max-w-4xl mx-auto text-blue-100">
            Our mission is to simplify academic project management by
            providing an intuitive platform where students can showcase
            their work and teachers can efficiently review and manage
            project submissions.
          </p>

        </div>

      </div>

      {/* Footer */}

      <footer className="bg-slate-900 text-gray-300 py-8 mt-12">

        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

          <p>
            © 2026 Student Project Management System
          </p>

          <p>
            Developed using React, Node.js, Express & MongoDB
          </p>

        </div>

      </footer>

    </div>
  );
};

export default About;