import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 py-20 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-4 text-xl text-blue-100">
            We'd love to hear from you. Feel free to reach out with any
            questions, suggestions, or feedback.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Form */}

          <div className="bg-white rounded-2xl shadow-xl p-8">

            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              📩 Send a Message
            </h2>

            <form className="space-y-6">

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Message subject"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition duration-300 shadow-lg"
              >
                Send Message
              </button>

            </form>

          </div>

          {/* Contact Information */}

          <div className="space-y-8">

            <div className="bg-white rounded-2xl shadow-xl p-8">

              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                📞 Contact Information
              </h2>

              <div className="space-y-6">

                <div className="flex items-center gap-4">
                  <div className="text-3xl">📧</div>

                  <div>
                    <h4 className="font-semibold text-lg">Email</h4>
                    <p className="text-gray-600">
                      support@projectportal.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-3xl">📱</div>

                  <div>
                    <h4 className="font-semibold text-lg">Phone</h4>
                    <p className="text-gray-600">
                      +91 98765 43210
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-3xl">📍</div>

                  <div>
                    <h4 className="font-semibold text-lg">Address</h4>
                    <p className="text-gray-600">
                      Project Management System
                      <br />
                      Lucknow, Uttar Pradesh
                      <br />
                      India
                    </p>
                  </div>
                </div>

              </div>

            </div>

            <div className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white rounded-2xl shadow-xl p-8">

              <h2 className="text-3xl font-bold mb-4">
                💡 Need Help?
              </h2>

              <p className="leading-7 text-blue-100">
                If you're facing issues with login, project submission,
                teacher approval, or anything else related to the Project
                Management System, feel free to contact us.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Footer */}

      <footer className="bg-slate-900 text-gray-300 py-8">

        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

          <p>
            © 2026 Student Project Management System
          </p>

          <p>
            Made with ❤️ using React & Tailwind CSS
          </p>

        </div>

      </footer>

    </div>
  );
};

export default Contact;