
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  CheckCircle2,
  MapPin,
  Package,
  CreditCard,
  Truck,
  Pencil,
  ArrowLeft
} from "lucide-react";

function Checkout() {

  const location = useLocation();
  const navigate = useNavigate();

  const productId = location.state?.productId;
  const initialQuantity = location.state?.quantity || 1;

  const [user, setUser] = useState(null);
  const [product, setProduct] = useState(null);
  const [quantity] = useState(initialQuantity);

  const [address, setAddress] = useState("");
  const [editAddress, setEditAddress] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function getCheckoutDetails() {

      try {

        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        if (!productId) {
          setError("Product information not found!");
          return;
        }

        // Get Logged In User
        const userResponse = await axios.get(
          "http://localhost:8063/auth/me",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(userResponse.data);
        setAddress(userResponse.data.address || "");

        // Get Product Details
        const productResponse = await axios.get(
          `http://localhost:8062/product/${productId}`
        );

        setProduct(productResponse.data);

      } catch (err) {

        console.error(err);
        setError("Unable to load checkout details!");

      } finally {
        setLoading(false);
      }
    }

    getCheckoutDetails();

  }, [productId, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h2 className="text-xl font-semibold text-green-700">
          Loading Checkout...
        </h2>
      </div>
    );
  }

  if (error || !product || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

        <h2 className="text-xl font-bold text-red-600">
          {error || "Checkout Details Not Found!"}
        </h2>

        <button
          onClick={() => navigate("/")}
          className="mt-5 bg-green-700 text-white px-6 py-3 rounded-lg"
        >
          Back to Plants
        </button>

      </div>
    );
  }

  const price = Number(
    String(product.price).replace(/[^0-9.]/g, "")
  ) || 0;

  const totalAmount = price * quantity;

  function handleContinue() {

    if (!address.trim()) {
      alert("Please enter your delivery address!");
      return;
    }

    alert("Checkout details are ready. Payment integration will be added next!");

  }

  return (

    <div className="min-h-screen bg-[#f1f3f6] pt-3 pb-8 px-4">

      <div className="max-w-[1250px] mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-gray-500 hover:text-green-700 text-sm mb-2"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT SECTION */}
          <div className="lg:col-span-2 space-y-4">

            {/* Checkout Steps */}
            <div className="bg-white p-5 shadow-sm">

              <div className="flex items-center justify-center gap-3 sm:gap-8">

                <div className="flex flex-col items-center">
                  <CheckCircle2 className="text-green-600" size={30} />
                  <span className="text-sm font-semibold mt-1">
                    Address
                  </span>
                </div>

                <div className="w-10 sm:w-20 h-[2px] bg-green-600"></div>

                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-green-700 text-white flex items-center justify-center font-bold">
                    2
                  </div>
                  <span className="text-sm font-bold mt-1">
                    Order Summary
                  </span>
                </div>

                <div className="w-10 sm:w-20 h-[2px] bg-gray-300"></div>

                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full border-2 border-gray-300 text-gray-400 flex items-center justify-center">
                    3
                  </div>
                  <span className="text-sm text-gray-400 mt-1">
                    Payment
                  </span>
                </div>

              </div>

            </div>

            {/* PRODUCT DETAILS - FIRST */}
            <div className="bg-white p-5 sm:p-6 shadow-sm">

              <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                <Package className="text-green-700" />
                Order Summary
              </h2>

              <div className="flex flex-col sm:flex-row gap-5">

                <div className="w-full sm:w-36 h-36 flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>

                <div className="flex-1">

                  <h3 className="text-lg font-bold text-gray-800">
                    {product.name}
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    {product.description}
                  </p>

                  <h2 className="text-xl font-bold text-green-700 mt-3">
                    ₹{price.toLocaleString("en-IN")}
                  </h2>

                  <p className="text-sm text-gray-600 mt-2">
                    Quantity: {quantity}
                  </p>

                  <p className="text-sm text-green-700 font-semibold mt-2">
                    <Truck size={16} className="inline mr-2" />
                    Delivery available
                  </p>

                </div>

              </div>

            </div>

            {/* DELIVERY ADDRESS - SECOND */}
            <div className="bg-white p-5 sm:p-6 shadow-sm">

              <div className="flex justify-between items-center mb-4">

                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <MapPin className="text-green-700" />
                  Deliver To:
                </h2>

                <button
                  onClick={() => setEditAddress(!editAddress)}
                  className="flex items-center gap-2 border border-green-700 text-green-700 px-4 py-2 rounded-lg hover:bg-green-50"
                >
                  <Pencil size={15} />
                  {editAddress ? "Cancel" : "Change"}
                </button>

              </div>

              <h3 className="font-bold text-gray-800">
                {user.name}

                <span className="ml-3 bg-green-100 text-green-800 text-xs px-3 py-1 rounded">
                  HOME
                </span>
              </h3>

              <p className="text-gray-600 mt-3">
                {user.email}
              </p>

              {editAddress ? (

                <div className="mt-4">

                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows="3"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-green-600"
                    placeholder="Enter delivery address"
                  />

                  <button
                    onClick={() => setEditAddress(false)}
                    className="mt-2 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800"
                  >
                    Save Address
                  </button>

                </div>

              ) : (

                <p className="text-gray-700 mt-3 leading-7">
                  {address || "Delivery address not available"}
                </p>

              )}

            </div>

            {/* TERMS */}
            <div className="text-sm text-gray-500 px-3 py-3">
              By continuing with the order, you confirm that your delivery
              details are correct.
            </div>

          </div>

          {/* RIGHT SECTION - PRICE DETAILS */}
          <div className="lg:col-span-1">

            <div className="bg-white shadow-sm sticky top-5">

              <h2 className="text-xl font-bold text-gray-800 p-5 border-b">
                Price Details
              </h2>

              <div className="p-5 space-y-5">

                <div className="flex justify-between text-gray-700">
                  <span>Selling Price</span>
                  <span>
                    ₹{price.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Quantity</span>
                  <span>{quantity}</span>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Delivery Charges</span>
                  <span className="text-green-700 font-semibold">
                    FREE
                  </span>
                </div>

                <div className="border-t border-dashed pt-5 flex justify-between font-bold text-gray-900 text-lg">
                  <span>Total Amount</span>
                  <span>
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="bg-green-50 text-green-700 text-center p-3 rounded-lg text-sm font-semibold">
                  <CheckCircle2 size={17} className="inline mr-2" />
                  Your order details are ready!
                </div>

              </div>

            </div>

            {/* CONTINUE BUTTON */}
            <div className="bg-white shadow-sm mt-3 p-4">

              <div className="flex justify-between items-center mb-4">

                <div>
                  <p className="text-sm text-gray-500">
                    Total Amount
                  </p>

                  <h2 className="text-xl font-bold text-gray-900">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </h2>
                </div>

                <CreditCard className="text-green-700" size={28} />

              </div>

              <button
                onClick={handleContinue}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg shadow-md transition duration-300"
              >
                CONTINUE
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Checkout;
