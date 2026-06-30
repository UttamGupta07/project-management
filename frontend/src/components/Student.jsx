 import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
 


const Student = () => {
  const navigate = useNavigate();
  const id = localStorage.getItem("id");
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  // const [projects, setProjects] = useState([]);
  const [project, setProject] = useState("");
  const [description, setDescription] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [allTeachers, setAllTeachers] = useState([]);

  // Fetch all projects of logged in student
 const [projects, setProjects] = useState([]);
 const handleLogout = () => {
   localStorage.removeItem("id");
   localStorage.removeItem("token");
   localStorage.removeItem("role");
   localStorage.removeItem("username");
 
   toast.success("Logged out successfully!");
 
   setTimeout(() => {
     navigate("/");
   }, 1000);
 };

const fetchProjects = async () => {
  try {
    const response = await axios.get(
      `http://localhost:4040/student/${id}/projects`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log(response.data);
    

    setProjects(response.data.studentProjects);
  } catch (err) {
    console.log(err);
  }
};

 

 

  // Fetch all teachers
  const fetchTeachers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4040/user/allteachers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await setAllTeachers(response.data.teachers);
    } catch (err) {
      console.log(err);
    }
  };
 
  // Add Project
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:4040/student/addproject",
        {
          project,
          description,
          studentId: id,
          teacherId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Project added successfully!")

      setProject("");
      setDescription("");
      setTeacherId("");

      // fetchProjects();
    } catch (err) {
      console.log(err);
      alert("Failed to add project");
    }
  };
   useEffect(()=>{
    fetchProjects()
  },[handleSubmit])

  useEffect(() => {
    fetchProjects();
    fetchTeachers();
  }, []);

   return (
  <div className="min-h-screen bg-gray-100 py-10 px-6">
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-3xl font-bold text-blue-700">
          Welcome to Student Dashboard
        </h2>
        <h3 className="text-xl text-gray-600 mt-2">
          Hello, <span className="font-semibold">{username}</span> 👋
        </h3>
               <button
    onClick={handleLogout}
    className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg font-semibold transition duration-300 shadow-lg"
  >
    🚪 Logout
  </button>
      </div>

      {/* Projects */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6">
          Your Projects
        </h3>

        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10">
            <div className="text-6xl mb-4">📁</div>
            <h2 className="text-2xl font-bold text-gray-700">
              No Projects Found
            </h2>
            <p className="text-gray-500 mt-2">
              Add your first project using the form below.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project._id}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl shadow-md p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <h4 className="text-xl font-bold text-blue-700">
                  {project.project}
                </h4>

                <p className="text-gray-600 mt-3">
                  <span className="font-semibold">Description:</span>{" "}
                  {project.description}
                </p>

                <div className="mt-4">
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    {project.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Project Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6">
          Add New Project
        </h3>

        <form
          onSubmit={handleSubmit}
          method="post"
          className="space-y-5"
        >
          <div>
            <label className="block mb-2 text-gray-700 font-medium">
              Project Name
            </label>

            <input
              type="text"
              value={project}
              onChange={(e) => setProject(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-700 font-medium">
              Description
            </label>

            <textarea
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
            ></textarea>
          </div>

          <div>
            <label className="block mb-2 text-gray-700 font-medium">
              Select Teacher
            </label>

            <select
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">Select Teacher</option>

              {allTeachers.map((teacher) => (
                <option key={teacher._id} value={teacher._id}>
                  {teacher.username}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Add Project
          </button>
        </form>
      </div>
    </div>
    <ToastContainer></ToastContainer>
  </div>
);
};

export default Student;