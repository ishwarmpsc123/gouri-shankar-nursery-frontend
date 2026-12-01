
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

import {
  User,
  Mail,
  LockKeyhole,
  MapPin,
  Eye,
  EyeOff,
  ArrowLeft
} from "lucide-react";

function Register() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    address: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  }

  async function handleRegister(e) {
    e.preventDefault();

    try {
      setLoading(true);

      const newUser = {
        name: user.name,
        email: user.email,
        password: user.password,
        address: user.address
      };

      const response = await axios.post(
        "http://localhost:8063/auth/signup",
        newUser
      );

      console.log("Success:", response.data);

      alert("Registration Successful!");

      navigate("/login");

    } catch (error) {

      console.log("Registration Error:", error);
      console.log("Status:", error.response?.status);
      console.log("Response:", error.response?.data);

      alert(
        error.response?.data?.message ||
        "Registration Failed! Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">

      {/* Page Back Arrow */}
      <button
        type="button"
        onClick={() => navigate("/login")}
        className="absolute left-6 top-6 flex items-center gap-2 rounded-lg p-2 text-gray-700 transition hover:bg-purple-100 hover:text-purple-700"
      >
        <ArrowLeft size={26} />
        <span className="font-medium">Back to Login</span>
      </button>

      {/* Register Card */}
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        {/* Heading */}
        <div className="mb-7 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
            <User size={30} className="text-purple-700" />
          </div>

          <h2 className="text-3xl font-bold text-gray-800">
            Create Account
          </h2>

          <p className="mt-2 text-gray-500">
            Join Gouri Shankar Nursery Today
          </p>

        </div>

        {/* Register Form */}
        <form onSubmit={handleRegister}>

          {/* Name */}
          <div className="mb-5">

            <label className="mb-2 block font-semibold text-gray-700">
              Full Name
            </label>

            <div className="flex items-center rounded-lg border border-gray-300 px-3 focus-within:border-purple-600">

              <User size={20} className="text-gray-400" />

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={user.name}
                onChange={handleChange}
                required
                className="w-full p-3 outline-none"
              />

            </div>
          </div>

          {/* Email */}
          <div className="mb-5">

            <label className="mb-2 block font-semibold text-gray-700">
              Email Address
            </label>

            <div className="flex items-center rounded-lg border border-gray-300 px-3 focus-within:border-purple-600">

              <Mail size={20} className="text-gray-400" />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={user.email}
                onChange={handleChange}
                required
                className="w-full p-3 outline-none"
              />

            </div>
          </div>

          {/* Password */}
          <div className="mb-5">

            <label className="mb-2 block font-semibold text-gray-700">
              Password
            </label>

            <div className="flex items-center rounded-lg border border-gray-300 px-3 focus-within:border-purple-600">

              <LockKeyhole size={20} className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={user.password}
                onChange={handleChange}
                required
                className="w-full p-3 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-500"
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>
          </div>

          {/* Address */}
          <div className="mb-6">

            <label className="mb-2 block font-semibold text-gray-700">
              Address
            </label>

            <div className="flex items-center rounded-lg border border-gray-300 px-3 focus-within:border-purple-600">

              <MapPin size={20} className="text-gray-400" />

              <input
                type="text"
                name="address"
                placeholder="Enter your address"
                value={user.address}
                onChange={handleChange}
                required
                className="w-full p-3 outline-none"
              />

            </div>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-[#16094A] via-[#351052] to-[#65102F] py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

        {/* Login Link */}
        <div className="mt-6 text-center">

          <p className="text-gray-600">
            Already have an account?

            <Link
              to="/login"
              className="ml-2 font-bold text-purple-700 hover:underline"
            >
              Login Now
            </Link>
          </p>

        </div>

        {/* Home Link */}
        <div className="mt-4 text-center">

          <Link
            to="/home"
            className="text-sm text-gray-500 hover:text-purple-700"
          >
            Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Register;
