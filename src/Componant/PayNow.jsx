
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Minus, Plus, ArrowLeft, CreditCard } from "lucide-react";

import CommonPopup from "./CommonPopup.jsx";

function PayNow() {
  const location = useLocation();
  const navigate = useNavigate();

  const plant = location.state?.plant;

  const [quantity, setQuantity] = useState(1);
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  if (!plant) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-2xl font-bold text-red-600">
          Plant Data Not Found!
        </h1>

        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 text-white px-5 py-2 mt-5 rounded"
        >
          Back to Plants
        </button>
      </div>
    );
  }

  // Proceed to Checkout
  function handlePayment() {
    const token = localStorage.getItem("token");

    if (token) {
      navigate("/checkout", {
        state: {
          productId: plant.id,
          quantity: quantity
        }
      });
    } else {
      setShowLoginPopup(true);
    }
  }

  // Login From Popup
  function handlePopupLogin() {
    setShowLoginPopup(false);

    navigate("/login", {
      state: {
        from: "/checkout",
        plant: plant,
        quantity: quantity
      }
    });
  }

  return (
    <div className="max-w-[1200px] mx-auto mt-6 px-5 pb-10">

      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 mb-5
        text-gray-600 hover:text-green-700
        font-medium transition"
      >
        <ArrowLeft size={18} />
        Back to Plants
      </button>

      {/* Main Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Image */}
        <div className="w-full h-[450px] overflow-hidden rounded-2xl shadow-lg">
          <img
            src={plant.image}
            alt={plant.name}
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col">

          <h1 className="text-3xl font-bold text-gray-900">
            {plant.name}
          </h1>

          <p className="text-base text-green-700 font-semibold mt-2">
            Discount: {plant.discount}
          </p>

          <h2 className="text-2xl font-bold text-green-700 mt-2">
            ₹ {plant.price}
          </h2>

          <p className="text-sm text-gray-600 mt-2">
            <b>Availability:</b> {plant.stock} in stock
          </p>

          {/* Quantity */}
          <p className="font-semibold text-gray-700 mt-4 mb-2">
            Quantity
          </p>

          <div className="flex items-center gap-3">

            <button
              onClick={() =>
                setQuantity((prev) => Math.max(1, prev - 1))
              }
              disabled={quantity <= 1}
              className="w-10 h-10 flex items-center justify-center
              rounded-xl border border-gray-300 bg-white shadow-sm
              hover:bg-red-50 hover:border-red-300 hover:text-red-600
              disabled:opacity-40 disabled:cursor-not-allowed
              transition duration-200"
            >
              <Minus size={18} />
            </button>

            <div className="w-12 h-10 flex items-center justify-center
            rounded-xl bg-gray-100 border border-gray-200 font-bold text-lg">
              {quantity}
            </div>

            <button
              onClick={() => setQuantity((prev) => prev + 1)}
              className="w-10 h-10 flex items-center justify-center
              rounded-xl border border-gray-300 bg-white shadow-sm
              hover:bg-green-50 hover:border-green-400 hover:text-green-700
              transition duration-200"
            >
              <Plus size={18} />
            </button>

          </div>

          {/* Description */}
          <h2 className="text-xl font-bold mt-6 mb-2 text-gray-900">
            Description
          </h2>

          <p className="text-gray-600 text-base leading-7 whitespace-pre-line">
            {plant.description}
          </p>

          {/* Pay Now */}
          <button
            onClick={handlePayment}
            className="mt-6 flex items-center justify-center gap-3
            bg-gradient-to-r from-yellow-300 to-yellow-400
            hover:from-yellow-400 hover:to-yellow-500
            text-gray-900 font-bold py-3 rounded-xl
            shadow-md hover:shadow-lg hover:scale-[1.02]
            transition duration-300"
          >
            <CreditCard size={20} />
            PAY NOW
          </button>

        </div>
      </div>

      {/* Common Login Popup */}
      {showLoginPopup && (
        <CommonPopup
          title="Login Required"
          message="You haven't logged in. Please login to continue with your purchase."
          buttonText="Login Now"
          onButtonClick={handlePopupLogin}
          onClose={() => setShowLoginPopup(false)}
        />
      )}

    </div>
  );
}

export default PayNow;
