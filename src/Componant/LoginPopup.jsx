
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowLeft
} from "lucide-react";

function LoginPopup() {

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8063/auth/login",
        {
          email: email,
          password: password,
        }
      );

      // Save JWT token
      const token = response.data;
      localStorage.setItem("token", token);

      // Update Navbar login status
      window.dispatchEvent(new Event("loginStatusChanged"));

      alert("Login Successful!");

      // Check where login was initiated
      const redirectPath = location.state?.from;

      // If login initiated from PayNow popup
      if (redirectPath === "/checkout") {

        navigate("/checkout", {
          state: {
            productId: location.state?.plant?.id,
            quantity: location.state?.quantity,
          },
          replace: true,
        });

      }

      // If login initiated from Navbar Account
      else {

        navigate("/home", {
          replace: true,
        });

      }

    } catch (error) {

      console.error("Login Error:", error);

      if (error.response) {
        alert(
          error.response.data?.message ||
          "Invalid Email or Password"
        );
      } else {
        alert("Server is not responding. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  }

  return (

    <div className="relative min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">

      {/* Page Back Arrow */}
      <button
        type="button"
        onClick={() => navigate("/home")}
        className="absolute left-6 top-6 flex items-center gap-2 rounded-lg p-2 text-gray-700 transition hover:bg-purple-100 hover:text-purple-700"
      >
        <ArrowLeft size={26} />
        <span className="font-medium">Back to Home</span>
      </button>

      {/* Login Card */}
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        {/* Heading */}
        <div className="mb-7 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
            <LockKeyhole size={30} className="text-purple-700" />
          </div>

          <h2 className="text-3xl font-bold text-gray-800">
            Welcome Back
          </h2>

          <p className="mt-2 text-gray-500">
            Login to your Gouri Shankar Nursery account
          </p>

        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="mb-5">

            <label className="mb-2 block font-semibold text-gray-700">
              Email Address
            </label>

            <div className="flex items-center rounded-lg border border-gray-300 px-3 focus-within:border-purple-600">

              <Mail size={20} className="text-gray-400" />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 outline-none"
                required
              />

            </div>

          </div>

          {/* Password */}
          <div className="mb-6">

            <label className="mb-2 block font-semibold text-gray-700">
              Password
            </label>

            <div className="flex items-center rounded-lg border border-gray-300 px-3 focus-within:border-purple-600">

              <LockKeyhole size={20} className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 outline-none"
                required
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

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-[#16094A] via-[#351052] to-[#65102F] py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </form>

        {/* Register Link */}
        <div className="mt-6 text-center">

          <p className="text-gray-600">
            Don't have an account?{" "}

            <Link
              to="/register"
              className="font-bold text-purple-700 hover:underline"
            >
              Register Now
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

export default LoginPopup;
