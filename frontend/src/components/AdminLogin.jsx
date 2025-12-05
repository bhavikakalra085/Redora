import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import getBaseUrl from "../utils/baseURL";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [message, setMessage] = useState("");
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        `${getBaseUrl()}/api/auth/admin`,
        data,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const auth = response.data;

      // STORE ADMIN TOKEN
      if (auth.token) {
        localStorage.setItem("token", auth.token);

        // OPTIONAL: Auto-expire after 1 hour
        setTimeout(() => {
          localStorage.removeItem("token");
          alert("Admin session expired! Please login again.");
          navigate("/");
        }, 3600 * 1000);
      }

      alert("Admin Login Successful!");
      navigate("/dashboard"); // redirect to admin dashboard

    } catch (error) {
      console.error(error);
      setMessage("Invalid username or password");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <div className="w-full max-w-sm mx-auto bg-white shadow-md rounded px-8 pt-6 pb-8">
        <h2 className="text-xl font-semibold mb-4 text-center">
          Admin Dashboard Login
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Username */}
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="username"
            >
              Username
            </label>
            <input
              {...register("username", { required: true })}
              type="text"
              id="username"
              placeholder="Enter username"
              className="shadow border rounded w-full py-2 px-3 focus:outline-none"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="password"
            >
              Password
            </label>
            <input
              {...register("password", { required: true })}
              type="password"
              id="password"
              placeholder="Enter password"
              className="shadow border rounded w-full py-2 px-3 focus:outline-none"
            />
          </div>

          {/* Error Message */}
          {message && <p className="text-red-500 text-xs italic mb-3">{message}</p>}

          {/* Button */}
          <button
            type="submit"
            className="bg-blue-500 w-full hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-gray-500 text-xs">
          ©2025 Book Store. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
