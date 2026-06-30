import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {toast,ToastContainer} from 'react-toastify'

const Login = () => {
     const navigate = useNavigate()
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const handelLogin= async(e)=>{
        e.preventDefault();
        if(!email || !password){
           return toast.error("All fields are required");
        }
        try{
            const login= await axios.post("http://localhost:4040/user/login",{email,password});
            setEmail(""
            )
            setPassword("");
            console.log(login)
            localStorage.setItem("id",login.data.data.id);

            localStorage.setItem("token",login.data.data.token);
            localStorage.setItem("role",login.data.data.role);
            localStorage.setItem("username",login.data.data.name);
            if(login.data.data.role==="Teacher")
                navigate("/teacherdash");
            else
                navigate("/studentdash");

        }
        catch(error){
            toast.error("user not registerd");
            console.log(error);
            
        }

    };
    useEffect(()=>{
        handelLogin
    },[])

   return (
  <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center px-4">

    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

      <div className="text-center mb-8">
        <div className="text-6xl mb-3">🔐</div>

        <h2 className="text-3xl font-bold text-gray-800">
          Welcome Back
        </h2>

        <p className="text-gray-500 mt-2">
          Login to continue to your dashboard
        </p>
      </div>

      <form onSubmit={handelLogin} className="space-y-6">

        <div>
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-2"
          >
            Email Address
          </label>

          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-gray-700 font-medium mb-2"
          >
            Password
          </label>

          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300 shadow-md hover:shadow-lg"
        >
          Login
        </button>

      </form>

      <div className="mt-6 text-center text-gray-500">
        Don't have an account?
        <span className="text-blue-600 font-semibold cursor-pointer ml-1 hover:underline"
         onClick={() => navigate("/signup")}>
          Sign Up
        </span>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />

    </div>

  </div>
);
}

export default Login