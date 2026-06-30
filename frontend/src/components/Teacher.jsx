import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const Teacher = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const id = localStorage.getItem("id");
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  const [projects, setProjects] = useState([]);
  const [approvedProjects, setApprovedProjects] = useState([])
  const [rejectedProjects, setRejectedProjects] = useState([]);
  const fetchProjects = async () => {
    try {
      const response = await axios.get(
        `http://localhost:4040/teacher/projects/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProjects(response.data.projects);
    }
    catch (err) {
      console.log(err);

    }
  }
 const approve = async (pid) => {
  try {
    await axios.post(
      `http://localhost:4040/teacher/project/${pid}/approve`,
      {}, // request body (empty)
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast.success("Project Approved");
    fetchProjects();
  } catch (err) {
    console.log(err);
    toast.error("Failed to approve project");
  }
};

const reject = async (pid) => {
  try {
    await axios.post(
      `http://localhost:4040/teacher/project/${pid}/reject`,
      {}, // request body (empty)
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast.warn("Project Rejected");
    fetchProjects();
  } catch (err) {
    console.log(err);
    toast.error("Failed to reject project");
  }
};
  const handleLogout = () => {
  localStorage.removeItem("id");
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("username");

  toast.success("Logged out successfully!");

  setTimeout(() => {
    navigate("/login");
  }, 1000);
};
  const filterApproved = () => {
    const approved = projects.filter((project) => project.status === "approved")
    setApprovedProjects(approved);

  }
  const filterRejected = () => {
    const rejected = projects.filter((project) => project.status === "rejected");
    setRejectedProjects(rejected)
  }

  useEffect(() => {
    fetchProjects();
  }, [])
  useEffect(() => {
    filterApproved();
    filterRejected();
  }, [projects]);
   return (
  <div className="min-h-screen bg-slate-100 py-8 px-6">
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 rounded-2xl shadow-xl p-8 text-white mb-8">
        <h1 className="text-4xl font-bold">
          Welcome, {username} 👋
        </h1>

        <p className="mt-2 text-blue-100 text-lg">
          Manage and review all submitted student projects.
        </p>
          <button
    onClick={handleLogout}
    className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg font-semibold transition duration-300 shadow-lg"
  >
    🚪 Logout
  </button>


      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <p className="text-gray-500">📂 Total Projects</p>
          <h2 className="text-5xl font-bold text-blue-600 mt-3">
            {projects.length}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <p className="text-gray-500">✅ Approved</p>
          <h2 className="text-5xl font-bold text-green-600 mt-3">
            {approvedProjects.length}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <p className="text-gray-500">❌ Rejected</p>
          <h2 className="text-5xl font-bold text-red-600 mt-3">
            {rejectedProjects.length}
          </h2>
        </div>

      </div>

      {/* Submitted Projects */}

      <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

        <h2 className="text-3xl font-bold border-l-4 border-blue-600 pl-4 mb-8">
          📂 Submitted Projects
        </h2>

        {projects.length === 0 ? (

          <div className="flex flex-col items-center py-16">
            <div className="text-7xl">📁</div>

            <h2 className="text-3xl font-bold mt-4">
              No Projects Found
            </h2>

            <p className="text-gray-500 mt-2">
              Student projects will appear here.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {projects.map((project) => (

              <div
                key={project._id}
                className="bg-white rounded-2xl shadow-md border-l-4 border-blue-500 p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >

                <h3 className="text-2xl font-bold text-gray-800">
                  {project.project}
                </h3>

                <p className="text-gray-600 mt-4">
                  {project.description}
                </p>

                <span
                  className={`inline-block mt-5 px-4 py-2 rounded-full text-sm font-semibold ${
                    project.status === "approved"
                      ? "bg-green-100 text-green-700"
                      : project.status === "rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {project.status}
                </span>

                {project.status === "pending" && (

                  <div className="flex gap-3 mt-6">

                    <button
                      onClick={() => approve(project._id)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => reject(project._id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition"
                    >
                      Reject
                    </button>

                  </div>

                )}

              </div>

            ))}

          </div>

        )}

      </div>

      {/* Rejected */}

      <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

        <h2 className="text-3xl font-bold border-l-4 border-red-600 pl-4 mb-8">
          ❌ Rejected Projects
        </h2>

        {rejectedProjects.length === 0 ? (

          <div className="text-center py-10 text-gray-500">
            No Rejected Projects
          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {rejectedProjects.map((project) => (

              <div
                key={project._id}
                className="bg-white rounded-2xl shadow-md border-l-4 border-red-500 p-6"
              >

                <h3 className="text-xl font-bold">
                  {project.project}
                </h3>

                <p className="text-gray-600 mt-3">
                  {project.description}
                </p>

                <span className="inline-block mt-5 px-4 py-2 rounded-full bg-red-100 text-red-700 font-semibold">
                  Rejected
                </span>

              </div>

            ))}

          </div>

        )}

      </div>

      {/* Approved */}

      <div className="bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-3xl font-bold border-l-4 border-green-600 pl-4 mb-8">
          ✅ Approved Projects
        </h2>

        {approvedProjects.length === 0 ? (

          <div className="text-center py-10 text-gray-500">
            No Approved Projects
          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {approvedProjects.map((project) => (

              <div
                key={project._id}
                className="bg-white rounded-2xl shadow-md border-l-4 border-green-500 p-6"
              >

                <h3 className="text-xl font-bold">
                  {project.project}
                </h3>

                <p className="text-gray-600 mt-3">
                  {project.description}
                </p>

                <span className="inline-block mt-5 px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold">
                  Approved
                </span>

              </div>

            ))}

          </div>

        )}

      </div>

      <ToastContainer />

    </div>
  </div>
);
}

export default Teacher;