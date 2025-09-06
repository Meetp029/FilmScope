import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../features/authSlice";
import { useDispatch } from "react-redux";

function Signup() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onsubmit = (data) => {
    dispatch(signupUser(data));
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black">
      <form
        onSubmit={handleSubmit(onsubmit)}
        className="bg-gray-800/95 p-6 rounded-xl shadow-2xl w-96"
      >
        <h2 className="text-2xl font-bold mb-5 text-center text-white">
          Sign Up
        </h2>

        <label className="block text-gray-300 mb-1">Username</label>
        <input
          type="text"
          placeholder="Enter Username"
          className="w-full p-2 border border-gray-600 rounded-lg mb-3 bg-gray-700 text-white placeholder-gray-400"
          {...register("username", { required: "Username is required" })}
        />

        <label className="block text-gray-300 mb-1">Email</label>
        <input
          type="email"
          placeholder="Enter Your Email ID"
          className="w-full p-2 border border-gray-600 rounded-lg mb-3 bg-gray-700 text-white placeholder-gray-400"
          {...register("email", { required: "Email Id is required" })}
        />

        <label className="block text-gray-300 mb-1">Date of Birth</label>
        <input
          type="date"
          className="w-full p-2 border border-gray-600 rounded-lg mb-3 bg-gray-700 text-white"
          {...register("dob", { required: "Date of Birth is required" })}
        />

        <label className="block text-gray-300 mb-1">Password</label>
        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-2 border border-gray-600 rounded-lg mb-4 bg-gray-700 text-white placeholder-gray-400"
          {...register("password", { required: "Password is required" })}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Sign Up
        </button>

        <p className="mt-3 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
