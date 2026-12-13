
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { ORDER_API } from "../api.js";

import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Wallet,
  Landmark,
  LockKeyhole,
  Package,
  Truck,
  Leaf,
  ChevronRight,
  BadgeCheck
} from "lucide-react";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    product,
    quantity = 1,
    address = "",
    user = null,
    totalAmount: receivedTotal
  } = location.state || {};

  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const price =
    Number(String(product?.price || 0).replace(/[^0-9.]/g, "")) || 0;

  const totalAmount = receivedTotal || price * quantity;

  const paymentMethods = [
    {
      id: "upi",
      name: "UPI",
      description: "Google Pay, PhonePe, Paytm & more",
      icon: Smartphone,
      tag: "Popular"
    },
    {
      id: "card",
      name: "Credit / Debit Card",
      description: "Visa, Mastercard, RuPay",
      icon: CreditCard
    },
    {
      id: "netbanking",
      name: "Net Banking",
      description: "All major banks supported",
      icon: Landmark
    },
    {
      id: "wallet",
      name: "Wallet",
      description: "Pay using your preferred wallet",
      icon: Wallet
    }
  ];

  // Load Razorpay Checkout Script
  function loadRazorpayScript() {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  }

  // Start Payment
  async function handlePayment() {
    if (loading) return;

    setError("");

    if (!product?.id) {
      setError("Product details are missing.");
      return;
    }

    if (!address.trim()) {
      setError("Delivery address is required.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login before making payment.");
      return;
    }

    try {
      setLoading(true);

      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error("Razorpay Checkout could not be loaded.");
      }

      const createResponse = await axios.post(
        `${ORDER_API}/order/create-payment`,
        {
          productId: product.id,
          quantity: Number(quantity),
          address: address
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      const paymentData = createResponse.data;

      if (
        !paymentData.razorpayOrderId ||
        !paymentData.keyId ||
        !paymentData.amount
      ) {
        throw new Error("Invalid payment details received from server.");
      }

      const options = {
        key: paymentData.keyId,
        amount: paymentData.amount,
        currency: paymentData.currency,
        name: "Gouri Shankar Nursery",
        description: `Payment for ${product.name}`,
        order_id: paymentData.razorpayOrderId,

        prefill: {
          name: user?.name || "",
          email: user?.email || ""
        },

        notes: {
          productName: product.name,
          quantity: String(quantity)
        },

        theme: {
          color: "#15803d"
        },

        handler: async function (response) {
          try {
            const verifyResponse = await axios.post(
              `${ORDER_API}/order/verify-payment`,
              {
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                  "Content-Type": "application/json"
                }
              }
            );

            alert(
              verifyResponse.data ||
              "Payment successful and order placed successfully!"
            );

            navigate("/", {
              replace: true,
              state: {
                orderSuccess: true
              }
            });

          } catch (verificationError) {
            console.error("Payment Verification Error:", verificationError);

            setError(
              verificationError.response?.data?.message ||
              verificationError.response?.data ||
              "Payment verification failed. Please contact support."
            );

          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          }
        }
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.error("Payment Failed:", response.error);

        setError(
          response.error?.description ||
          "Payment failed. Please try again."
        );

        setLoading(false);
      });

      razorpay.open();

    } catch (err) {
      console.error("Payment Error:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Unable to start payment. Please try again."
      );

      setLoading(false);
    }
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f1f3f6] flex flex-col items-center justify-center px-4 text-center">
        <Package size={55} className="text-gray-400 mb-4" />

        <h2 className="text-lg sm:text-xl font-bold text-gray-800">
          Payment Details Not Found!
        </h2>

        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          Please go back and continue your checkout.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-5 bg-green-700 text-white px-6 py-3 rounded-lg"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#f1f3f6] pt-3 sm:pt-5 pb-8 sm:pb-10 px-2 min-[380px]:px-3 sm:px-5 md:px-6 overflow-x-clip">

      <div className="max-w-[1250px] w-full min-w-0 mx-auto">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          disabled={loading}
          className="flex items-center gap-2 text-gray-500 hover:text-green-700 text-xs sm:text-sm mb-4 transition"
        >
          <ArrowLeft size={17} />
          Back to Checkout
        </button>

        {/* PAGE HEADING */}
        <div className="mb-5 sm:mb-6">
          <div className="flex items-center gap-2 text-green-700 mb-2">
            <Leaf size={22} />
            <span className="text-xs sm:text-sm font-bold tracking-wide">
              GOURI SHANKAR NURSERY
            </span>
          </div>

          <h1 className="text-xl min-[380px]:text-2xl sm:text-3xl font-bold text-gray-900">
            Complete Your Payment
          </h1>

          <p className="text-gray-500 text-xs sm:text-sm mt-2 leading-5">
            Choose your preferred payment method to complete your order.
          </p>
        </div>

        {/* CHECKOUT STEPS */}
        <div className="bg-white p-3 min-[380px]:p-4 sm:p-6 shadow-sm rounded-xl mb-4 sm:mb-6">
          <div className="flex items-center justify-center gap-1 min-[380px]:gap-2 sm:gap-8">

            <div className="flex flex-col items-center min-w-0">
              <CheckCircle2 size={25} className="text-green-600 sm:w-[29px] sm:h-[29px]" />
              <span className="text-[10px] min-[380px]:text-xs sm:text-sm font-semibold mt-1.5 text-gray-700">
                Address
              </span>
            </div>

            <div className="flex-1 max-w-20 h-[2px] bg-green-600"></div>

            <div className="flex flex-col items-center min-w-0">
              <CheckCircle2 size={25} className="text-green-600 sm:w-[29px] sm:h-[29px]" />
              <span className="text-[10px] min-[380px]:text-xs sm:text-sm font-semibold mt-1.5 text-gray-700 whitespace-nowrap">
                Order Summary
              </span>
            </div>

            <div className="flex-1 max-w-20 h-[2px] bg-green-600"></div>

            <div className="flex flex-col items-center min-w-0">
              <div className="w-[25px] h-[25px] sm:w-[29px] sm:h-[29px] rounded-full bg-green-700 text-white flex items-center justify-center text-sm font-bold">
                3
              </div>
              <span className="text-[10px] min-[380px]:text-xs sm:text-sm font-bold mt-1.5 text-green-700">
                Payment
              </span>
            </div>

          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">

          {/* LEFT SECTION */}
          <div className="lg:col-span-2 min-w-0 space-y-4 sm:space-y-5">

            {/* ORDER SUMMARY - FIRST */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">

              <div className="p-4 sm:p-5 border-b border-gray-100">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">
                  Order Summary
                </h2>

                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Review your order before payment.
                </p>
              </div>

              {/* PRODUCT */}
              <div className="p-4 sm:p-5">
                <div className="flex gap-3 sm:gap-4 items-start">

                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-gray-800 line-clamp-2">
                      {product.name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-2">
                      Quantity: {quantity}
                    </p>

                    <p className="text-sm sm:text-base font-bold text-green-700 mt-2">
                      ₹{price.toLocaleString("en-IN")}
                    </p>
                  </div>

                </div>
              </div>

              <div className="border-t border-gray-100 mx-4 sm:mx-5"></div>

              {/* PRICE DETAILS */}
              <div className="p-4 sm:p-5 space-y-4">

                <div className="flex justify-between gap-3 text-xs sm:text-sm text-gray-600">
                  <span>Product Price</span>
                  <span>₹{price.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between gap-3 text-xs sm:text-sm text-gray-600">
                  <span>Quantity</span>
                  <span>{quantity}</span>
                </div>

                <div className="flex justify-between gap-3 text-xs sm:text-sm text-gray-600">
                  <span>Delivery Charges</span>
                  <span className="text-green-700 font-semibold">FREE</span>
                </div>

                <div className="border-t border-dashed border-gray-300 pt-4">
                  <div className="flex justify-between items-center gap-2">

                    <span className="text-sm sm:text-base font-bold text-gray-900">
                      Total Amount
                    </span>

                    <span className="text-xl sm:text-2xl font-bold text-green-700 shrink-0">
                      ₹{Number(totalAmount).toLocaleString("en-IN")}
                    </span>

                  </div>
                </div>

              </div>
            </div>

            {/* PAYMENT METHODS - BELOW ORDER SUMMARY */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">

              <div className="p-4 sm:p-6 border-b border-gray-100">
                <h2 className="text-base sm:text-xl font-bold text-gray-800 flex items-center gap-2">
                  <CreditCard className="text-green-700 shrink-0" size={22} />
                  Select Payment Method
                </h2>

                <p className="text-xs sm:text-sm text-gray-500 mt-2 leading-5">
                  All transactions are processed securely through Razorpay.
                </p>
              </div>

              <div className="p-3 min-[380px]:p-4 sm:p-6 space-y-3">

                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  const isSelected = selectedMethod === method.id;

                  return (
                    <button
                      type="button"
                      key={method.id}
                      disabled={loading}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`w-full min-w-0 flex items-center gap-2 min-[380px]:gap-3 sm:gap-4 p-3 min-[380px]:p-4 rounded-xl border-2 text-left transition duration-200 ${
                        isSelected
                          ? "border-green-600 bg-green-50"
                          : "border-gray-200 hover:border-green-300 hover:bg-gray-50"
                      }`}
                    >

                      <div
                        className={`w-9 h-9 min-[380px]:w-11 min-[380px]:h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          isSelected
                            ? "bg-green-700 text-white"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <Icon size={21} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">

                          <h3 className="text-xs min-[380px]:text-sm sm:text-base font-bold text-gray-800 break-words">
                            {method.name}
                          </h3>

                          {method.tag && (
                            <span className="text-[9px] sm:text-[10px] font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full">
                              {method.tag}
                            </span>
                          )}

                        </div>

                        <p className="text-[10px] min-[380px]:text-xs sm:text-sm text-gray-500 mt-1 leading-4">
                          {method.description}
                        </p>
                      </div>

                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          isSelected
                            ? "border-green-700"
                            : "border-gray-300"
                        }`}
                      >
                        {isSelected && (
                          <div className="w-2.5 h-2.5 rounded-full bg-green-700"></div>
                        )}
                      </div>

                    </button>
                  );
                })}

              </div>
            </div>

            {/* DELIVERY INFORMATION */}
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">

              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm sm:text-base font-bold text-gray-800 flex items-center gap-2">
                  <Truck className="text-green-700 shrink-0" size={21} />
                  Delivery Information
                </h2>

                <BadgeCheck className="text-green-600 shrink-0" size={22} />
              </div>

              <div className="mt-4 bg-gray-50 rounded-lg p-3 sm:p-4">
                <p className="font-semibold text-gray-800 text-sm sm:text-base break-words">
                  {user?.name || "Customer"}
                </p>

                <p className="text-xs sm:text-sm text-gray-500 mt-2 break-all">
                  {user?.email || ""}
                </p>

                <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-6 break-words">
                  {address || "Delivery address not available"}
                </p>
              </div>
            </div>

            {/* SECURITY INFORMATION */}
            <div className="bg-green-50 border border-green-100 rounded-xl p-4 sm:p-5">
              <div className="flex gap-3">

                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="text-green-700" size={22} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-green-900">
                    Safe & Secure Payments
                  </h3>

                  <p className="text-xs sm:text-sm text-green-800 mt-1 leading-5 sm:leading-6">
                    Your payment information is protected by Razorpay's secure payment gateway.
                  </p>
                </div>

              </div>
            </div>

            {/* ERROR + PAY BUTTON */}
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-5">

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-xs sm:text-sm break-words mb-4">
                  {String(error)}
                </div>
              )}

              <div className="bg-green-50 rounded-lg p-3 flex items-center gap-2 mb-4">
                <CheckCircle2 size={17} className="text-green-700 flex-shrink-0" />

                <p className="text-[11px] sm:text-xs text-green-800 font-medium">
                  Your order details are ready for payment.
                </p>
              </div>

              <button
                onClick={handlePayment}
                disabled={loading}
                className={`w-full ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-700 hover:bg-green-800"
                } text-white font-bold py-3 sm:py-4 rounded-xl shadow-md hover:shadow-lg transition duration-300 flex items-center justify-center gap-2 text-sm sm:text-base`}
              >
                <LockKeyhole size={17} />

                {loading
                  ? "PROCESSING..."
                  : `PAY ₹${Number(totalAmount).toLocaleString("en-IN")}`}

                {!loading && <ChevronRight size={19} />}
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] sm:text-xs text-gray-400 mt-3">
                <ShieldCheck size={14} />
                Secure Payment Gateway
              </div>

            </div>

          </div>

          {/* RIGHT SECTION - PAYMENT PARTNER */}
          <div className="lg:col-span-1 min-w-0">

            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-5 lg:sticky lg:top-5">

              <p className="text-[10px] sm:text-xs text-gray-400 mb-3 text-center">
                PAYMENT PARTNER
              </p>

              <div className="flex justify-center items-center gap-2">
                <ShieldCheck className="text-blue-600" size={25} />

                <span className="text-base sm:text-lg font-bold text-gray-700">
                  Razorpay
                </span>
              </div>

              <div className="border-t border-gray-100 mt-4 pt-4 text-center">
                <p className="text-xs text-gray-500 leading-5">
                  Secure payment processing powered by Razorpay.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* FOOTER NOTE */}
        <div className="text-center mt-6 sm:mt-8 text-[10px] sm:text-xs text-gray-400">
          © Gouri Shankar Nursery. Growing happiness, naturally.
        </div>

      </div>
    </div>
  );
}

export default Payment;
