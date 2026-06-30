 import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("Student");

    const handelForm = async (e) => {
        e.preventDefault();

        if (!name || !email || !password || !role) {
            return toast.error("All fields are required");
        }

        try {
            const details = await axios.post(
                "http://localhost:4040/user/signup",
                {
                    username: name,
                    email,
                    password,
                    role,
                }
            );

            console.log(details);

            setName("");
            setEmail("");
            setPassword("");
            setRole("Student");

            toast.success("Registration Successful");

            setTimeout(() => {
                navigate("/login");
            }, 3000);
        } catch (error) {
            console.log(error);
            toast.error("Registration Failed");
        }
    };

    return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center px-4">

    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-6xl mb-3">📝</div>

        <h2 className="text-3xl font-bold text-gray-800">
          Create Account
        </h2>

        <p className="text-gray-500 mt-2">
          Join our Project Management Portal
        </p>
      </div>

      <form onSubmit={handelForm} className="space-y-5">

        {/* Username */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Username
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your username"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
        </div>

        {/* Email */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
        </div>

        {/* Password */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
        </div>

        {/* Role */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Select Role
          </label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          >
            <option value="Student">🎓 Student</option>
            <option value="Teacher">👨‍🏫 Teacher</option>
          </select>
        </div>

        {/* Submit Button */}

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition duration-300 shadow-md hover:shadow-lg"
        >
          Create Account
        </button>

      </form>

      {/* Footer */}

      <div className="text-center mt-6 text-gray-500">

        Already have an account?

        <span
          onClick={() => navigate("/login")}
          className="text-indigo-600 font-semibold ml-2 cursor-pointer hover:underline"
        >
          Login
        </span>

      </div>

    </div>
  </div>
);
};

export default Signup;