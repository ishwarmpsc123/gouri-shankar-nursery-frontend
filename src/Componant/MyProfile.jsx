
import { useState, useEffect } from "react";
import axios from "axios";
import {
  UserCircle,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Pencil,
  Save,
  X,
  ArrowLeft
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function MyProfile() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    address: ""
  });

  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  // Fetch Logged In User
  useEffect(() => {

    async function getUserProfile() {

      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        navigate("/login");
        return;
      }

      try {

        const response = await axios.get(
          "http://localhost:8063/auth/me",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(response.data);

        setFormData({
          name: response.data.name || "",
          email: response.data.email || "",
          mobile: response.data.mobile || "",
          address: response.data.address || ""
        });

      } catch (error) {

        console.log("Profile Fetch Error:", error);

        if (
          error.response?.status === 401 ||
          error.response?.status === 403
        ) {
          localStorage.removeItem("token");
          window.dispatchEvent(new Event("loginStatusChanged"));
          navigate("/login");
        }

      } finally {
        setLoading(false);
      }
    }

    getUserProfile();

  }, [navigate]);

  // Handle Input Change
  function handleChange(e) {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  // Edit Profile
  function handleEdit() {

    setFormData({
      name: user.name || "",
      email: user.email || "",
      mobile: user.mobile || "",
      address: user.address || ""
    });

    setMessage("");
    setErrorMessage("");
    setIsEditing(true);
  }

  // Cancel Edit
  function handleCancel() {

    setFormData({
      name: user.name || "",
      email: user.email || "",
      mobile: user.mobile || "",
      address: user.address || ""
    });

    setIsEditing(false);
    setErrorMessage("");
    setMessage("");
  }

  // Save Profile
  async function handleSave(e) {

    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMessage("Name and Email are required");
      return;
    }

    try {

      setSaving(true);
      setErrorMessage("");
      setMessage("");

      const response = await axios.put(
        `http://localhost:8063/auth/${user.id}`,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          mobile: formData.mobile.trim(),
          address: formData.address.trim()
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const emailChanged =
        user.email !== formData.email.trim();

      setUser({
        ...user,
        name: formData.name.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        address: formData.address.trim()
      });

      setIsEditing(false);

      if (emailChanged) {

        setMessage(
          "Profile updated successfully. Please login again using your new email."
        );

        localStorage.removeItem("token");
        window.dispatchEvent(new Event("loginStatusChanged"));

        setTimeout(() => {
          navigate("/login");
        }, 2500);

      } else {

        setMessage(
          response.data || "Profile updated successfully"
        );

      }

    } catch (error) {

      console.log("Profile Update Error:", error);

      setErrorMessage(
        typeof error.response?.data === "string"
          ? error.response.data
          : error.response?.data?.message ||
            "Unable to update profile. Please try again."
      );

    } finally {
      setSaving(false);
    }
  }

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-lg font-semibold text-gray-600">
          Loading Profile...
        </p>
      </div>
    );
  }

  // User Not Found
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

        <UserCircle size={70} className="text-gray-400 mb-4" />

        <h2 className="text-2xl font-bold text-gray-800">
          Profile Not Available
        </h2>

        <button
          onClick={() => navigate("/login")}
          className="mt-5 bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800"
        >
          Login
        </button>

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-4xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-700 hover:text-green-700 font-semibold mb-6 transition"
        >
          <ArrowLeft size={22} />
          Back
        </button>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          My Profile
        </h1>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-[#16094A] via-[#351052] to-[#65102F] p-8 text-center">

            <UserCircle
              size={90}
              className="text-white mx-auto mb-3"
            />

            <h2 className="text-2xl font-bold text-white">
              {user.name}
            </h2>

            <p className="text-green-300 mt-1">
              Nursery Member
            </p>

          </div>

          {/* User Details */}
          <div className="p-6 md:p-10">

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">

              <h3 className="text-xl font-bold text-gray-800">
                Personal Information
              </h3>

              {!isEditing && (

                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800"
                >
                  <Pencil size={17} />
                  Edit Profile
                </button>

              )}

            </div>

            {/* Success Message */}
            {message && (

              <div className="bg-green-100 text-green-800 p-3 rounded-lg mb-5">
                {message}
              </div>

            )}

            {/* Error Message */}
            {errorMessage && (

              <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
                {errorMessage}
              </div>

            )}

            {isEditing ? (

              /* Edit Form */
              <form onSubmit={handleSave}>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {/* Name */}
                  <div>

                    <label className="block text-sm font-semibold text-gray-600 mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                    />

                  </div>

                  {/* Email */}
                  <div>

                    <label className="block text-sm font-semibold text-gray-600 mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                    />

                  </div>

                  {/* Mobile */}
                  <div>

                    <label className="block text-sm font-semibold text-gray-600 mb-2">
                      Mobile Number
                    </label>

                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                    />

                  </div>

                  {/* Address */}
                  <div>

                    <label className="block text-sm font-semibold text-gray-600 mb-2">
                      Address
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows="2"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                    />

                  </div>

                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3 mt-8">

                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 disabled:opacity-60"
                  >
                    <Save size={18} />
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex items-center gap-2 bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600"
                  >
                    <X size={18} />
                    Cancel
                  </button>

                </div>

              </form>

            ) : (

              /* Profile Details */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Name */}
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">

                  <UserCircle className="text-green-700" size={25} />

                  <div>
                    <p className="text-sm text-gray-500">
                      Full Name
                    </p>

                    <p className="font-semibold text-gray-800">
                      {user.name || "Not Available"}
                    </p>
                  </div>

                </div>

                {/* Email */}
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">

                  <Mail className="text-green-700" size={25} />

                  <div>
                    <p className="text-sm text-gray-500">
                      Email Address
                    </p>

                    <p className="font-semibold text-gray-800 break-all">
                      {user.email || "Not Available"}
                    </p>
                  </div>

                </div>

                {/* Mobile */}
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">

                  <Phone className="text-green-700" size={25} />

                  <div>
                    <p className="text-sm text-gray-500">
                      Mobile Number
                    </p>

                    <p className="font-semibold text-gray-800">
                      {user.mobile || "Not Available"}
                    </p>
                  </div>

                </div>

                {/* Address */}
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">

                  <MapPin className="text-green-700" size={25} />

                  <div>
                    <p className="text-sm text-gray-500">
                      Address
                    </p>

                    <p className="font-semibold text-gray-800">
                      {user.address || "Not Available"}
                    </p>
                  </div>

                </div>

                {/* Role */}
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">

                  <ShieldCheck className="text-green-700" size={25} />

                  <div>
                    <p className="text-sm text-gray-500">
                      Account Role
                    </p>

                    <p className="font-semibold text-gray-800">
                      {user.role || "USER"}
                    </p>
                  </div>

                </div>

              </div>

            )}

          </div>

        </div>

      </div>

    </div>

  );

}

export default MyProfile;
