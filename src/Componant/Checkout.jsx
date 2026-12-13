
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { AUTH_API, PRODUCT_API } from "../api.js";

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

        const userResponse = await axios.get(
          `${AUTH_API}/auth/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(userResponse.data);
        setAddress(userResponse.data.address || "");

        const productResponse = await axios.get(
          `${PRODUCT_API}/product/${productId}`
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
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <h2 className="text-lg sm:text-xl font-semibold text-green-700 text-center">
          Loading Checkout...
        </h2>
      </div>
    );
  }

  if (error || !product || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 text-center">
        <h2 className="text-lg sm:text-xl font-bold text-red-600">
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

    navigate("/payment", {
      state: {
        product,
        quantity,
        address,
        user,
        totalAmount
      }
    });
  }

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#f1f3f6] pt-3 sm:pt-5 pb-8 px-2 min-[380px]:px-3 sm:px-5 md:px-6 overflow-x-clip">

      <div className="max-w-[1250px] w-full min-w-0 mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-gray-500 hover:text-green-700 text-sm mb-3 sm:mb-4"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">

          {/* LEFT SECTION */}
          <div className="lg:col-span-2 min-w-0 space-y-4 sm:space-y-5">

            {/* Checkout Steps */}
            <div className="bg-white p-3 min-[380px]:p-4 sm:p-5 shadow-sm rounded-lg">

              <div className="flex items-center justify-center gap-1 min-[380px]:gap-2 sm:gap-8">

                <div className="flex flex-col items-center min-w-0">
                  <CheckCircle2 className="text-green-600 w-6 h-6 sm:w-[30px] sm:h-[30px]" />

                  <span className="text-[10px] min-[380px]:text-xs sm:text-sm font-semibold mt-1">
                    Address
                  </span>
                </div>

                <div className="flex-1 max-w-20 h-[2px] bg-green-600"></div>

                <div className="flex flex-col items-center min-w-0">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-green-700 text-white flex items-center justify-center text-sm font-bold">
                    2
                  </div>

                  <span className="text-[10px] min-[380px]:text-xs sm:text-sm font-bold mt-1 whitespace-nowrap">
                    Order Summary
                  </span>
                </div>

                <div className="flex-1 max-w-20 h-[2px] bg-gray-300"></div>

                <div className="flex flex-col items-center min-w-0">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-gray-300 text-gray-400 flex items-center justify-center text-sm">
                    3
                  </div>

                  <span className="text-[10px] min-[380px]:text-xs sm:text-sm text-gray-400 mt-1">
                    Payment
                  </span>
                </div>

              </div>
            </div>

            {/* PRODUCT DETAILS */}
            <div className="bg-white p-3 min-[380px]:p-4 sm:p-6 shadow-sm rounded-lg">

              <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-4 sm:mb-5 flex items-center gap-2">
                <Package className="text-green-700 shrink-0" size={21} />
                Order Summary
              </h2>

              <div className="flex flex-row gap-3 min-[480px]:gap-5 items-start">

                <div className="w-24 h-24 min-[380px]:w-28 min-[380px]:h-28 sm:w-36 sm:h-36 flex-shrink-0">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-xl"
                  />

                </div>

                <div className="flex-1 min-w-0">

                  <h3 className="text-sm min-[380px]:text-base sm:text-lg font-bold text-gray-800 break-words">
                    {product.name}
                  </h3>

                  <p className="text-gray-500 text-xs sm:text-sm mt-1 sm:mt-2 line-clamp-3">
                    {product.description}
                  </p>

                  <h2 className="text-base sm:text-xl font-bold text-green-700 mt-2 sm:mt-3">
                    ₹{price.toLocaleString("en-IN")}
                  </h2>

                  <p className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2">
                    Quantity: {quantity}
                  </p>

                  <p className="text-xs sm:text-sm text-green-700 font-semibold mt-2">
                    <Truck size={15} className="inline mr-1 sm:mr-2" />
                    Delivery available
                  </p>

                </div>
              </div>
            </div>

            {/* DELIVERY ADDRESS */}
            <div className="bg-white p-3 min-[380px]:p-4 sm:p-6 shadow-sm rounded-lg">

              <div className="flex flex-wrap justify-between items-center gap-2 mb-4">

                <h2 className="text-base sm:text-lg font-bold text-gray-800 flex items-center gap-2">
                  <MapPin className="text-green-700 shrink-0" size={21} />
                  Deliver To:
                </h2>

                <button
                  onClick={() => setEditAddress(!editAddress)}
                  className="flex items-center gap-1.5 border border-green-700 text-green-700 px-3 py-2 rounded-lg hover:bg-green-50 text-xs sm:text-sm shrink-0"
                >
                  <Pencil size={14} />
                  {editAddress ? "Cancel" : "Change"}
                </button>

              </div>

              <h3 className="font-bold text-gray-800 text-sm sm:text-base break-words">

                {user.name}

                <span className="ml-2 inline-block bg-green-100 text-green-800 text-[10px] sm:text-xs px-3 py-1 rounded">
                  HOME
                </span>

              </h3>

              <p className="text-gray-600 text-xs sm:text-sm mt-2 break-all">
                {user.email}
              </p>

              {editAddress ? (

                <div className="mt-4">

                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows="3"
                    className="w-full min-w-0 border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:border-green-600 resize-y"
                    placeholder="Enter delivery address"
                  />

                  <button
                    onClick={() => setEditAddress(false)}
                    className="mt-2 w-full sm:w-auto bg-green-700 text-white px-5 py-2.5 rounded-lg hover:bg-green-800 text-sm"
                  >
                    Save Address
                  </button>

                </div>

              ) : (

                <p className="text-gray-700 text-sm sm:text-base mt-3 leading-6 sm:leading-7 break-words">
                  {address || "Delivery address not available"}
                </p>

              )}

            </div>

            {/* TERMS */}
            <div className="text-xs sm:text-sm text-gray-500 px-2 sm:px-3 py-2 sm:py-3">
              By continuing with the order, you confirm that your delivery details are correct.
            </div>

          </div>

          {/* RIGHT SECTION - PRICE DETAILS */}
          <div className="lg:col-span-1 min-w-0">

            <div className="bg-white shadow-sm rounded-lg lg:sticky lg:top-5 overflow-hidden">

              <h2 className="text-lg sm:text-xl font-bold text-gray-800 p-4 sm:p-5 border-b">
                Price Details
              </h2>

              <div className="p-4 sm:p-5 space-y-4 sm:space-y-5">

                <div className="flex justify-between gap-3 text-sm sm:text-base text-gray-700">
                  <span>Selling Price</span>
                  <span className="font-medium">
                    ₹{price.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm sm:text-base text-gray-700">
                  <span>Quantity</span>
                  <span>{quantity}</span>
                </div>

                <div className="flex justify-between gap-3 text-sm sm:text-base text-gray-700">
                  <span>Delivery Charges</span>
                  <span className="text-green-700 font-semibold">
                    FREE
                  </span>
                </div>

                <div className="border-t border-dashed pt-4 sm:pt-5 flex justify-between items-center gap-3 font-bold text-gray-900 text-base sm:text-lg">
                  <span>Total Amount</span>
                  <span className="shrink-0">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="bg-green-50 text-green-700 text-center p-3 rounded-lg text-xs sm:text-sm font-semibold">
                  <CheckCircle2 size={17} className="inline mr-2" />
                  Your order details are ready!
                </div>

              </div>
            </div>

            {/* CONTINUE BUTTON */}
            <div className="bg-white shadow-sm rounded-lg mt-3 p-4 sm:p-5">

              <div className="flex justify-between items-center gap-3 mb-4">

                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-gray-500">
                    Total Amount
                  </p>

                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </h2>
                </div>

                <CreditCard className="text-green-700 shrink-0" size={26} />

              </div>

              <button
                onClick={handleContinue}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 sm:py-4 rounded-lg shadow-md transition duration-300 text-sm sm:text-base"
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
