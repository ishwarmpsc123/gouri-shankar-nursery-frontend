
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { AUTH_API } from "../api.js";

import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  X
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
        `${AUTH_API}/auth/login`,
        {
          email: email,
          password: password,
        }
      );

      const token = response.data;

      localStorage.setItem("token", token);

      window.dispatchEvent(new Event("loginStatusChanged"));

      alert("Login Successful!");

      const redirectPath = location.state?.from;

      if (redirectPath === "/checkout") {

        navigate("/checkout", {
          state: {
            productId: location.state?.plant?.id,
            quantity: location.state?.quantity,
          },
          replace: true,
        });

      } else {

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

    <div className="
      min-h-screen
      w-full
      flex
      items-center
      justify-center
      bg-gray-100
      px-4
      py-10
    ">

      {/* LOGIN CARD */}
      <div className="
        relative
        w-full
        max-w-md
        rounded-2xl
        bg-white
        p-8
        shadow-2xl
      ">

        {/* CANCEL ICON */}
        <button
          type="button"
          onClick={() => navigate("/home")}
          title="Close Login"
          className="
            absolute
            right-4
            top-4
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-full
            bg-gray-100
            text-gray-600
            transition-all
            duration-300
            hover:bg-red-100
            hover:text-red-600
            hover:rotate-90
          "
        >
          <X size={22} />
        </button>

        {/* LOGIN HEADER */}
        <div className="mb-7 text-center">

          <div className="
            mx-auto
            mb-4
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            bg-purple-100
          ">
            <LockKeyhole
              size={30}
              className="text-purple-700"
            />
          </div>

          <h2 className="text-3xl font-bold text-gray-800">
            Welcome Back
          </h2>

          <p className="mt-2 text-gray-500">
            Login to your Gouri Shankar Nursery account
          </p>

        </div>

        {/* LOGIN FORM */}
        <form onSubmit={handleLogin}>

          {/* EMAIL */}
          <div className="mb-5">

            <label className="mb-2 block font-semibold text-gray-700">
              Email Address
            </label>

            <div className="
              flex
              items-center
              rounded-lg
              border
              border-gray-300
              px-3
              focus-within:border-purple-600
              focus-within:ring-2
              focus-within:ring-purple-100
            ">

              <Mail
                size={20}
                className="text-gray-400"
              />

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

          {/* PASSWORD */}
          <div className="mb-6">

            <label className="mb-2 block font-semibold text-gray-700">
              Password
            </label>

            <div className="
              flex
              items-center
              rounded-lg
              border
              border-gray-300
              px-3
              focus-within:border-purple-600
              focus-within:ring-2
              focus-within:ring-purple-100
            ">

              <LockKeyhole
                size={20}
                className="text-gray-400"
              />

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
                className="text-gray-500 hover:text-purple-700"
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>

          </div>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              rounded-lg
              bg-gradient-to-r
              from-[#16094A]
              via-[#351052]
              to-[#65102F]
              py-3
              font-semibold
              text-white
              shadow-md
              transition
              hover:opacity-90
              hover:shadow-lg
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </form>

        {/* REGISTER LINK */}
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

        {/* BACK TO HOME */}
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
