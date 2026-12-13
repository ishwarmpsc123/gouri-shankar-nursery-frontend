
import { useEffect, useState } from "react";
import {
  X,
  Leaf,
  Globe,
  Server,
  Database,
  Lock,
  ShoppingBag,
  Info,
  Clock
} from "lucide-react";

function WelcomePopup() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Check whether popup was already shown in this session
    const popupShown = sessionStorage.getItem("welcomePopupShown");

    if (popupShown === "true") {
      return;
    }

    const timer = setTimeout(() => {
      setShowPopup(true);
      sessionStorage.setItem("welcomePopupShown", "true");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    sessionStorage.setItem("welcomePopupShown", "true");
    setShowPopup(false);
  };

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">

      <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">

        {/* Close Button */}
        <button
          onClick={closePopup}
          className="absolute top-3 right-3 z-10 bg-white text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full p-2 shadow"
          aria-label="Close popup"
        >
          <X size={23} />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-[#16094A] via-[#351052] to-[#65102F] text-white text-center px-5 py-7">

          <div className="flex justify-center mb-3">
            <div className="bg-white/15 p-3 rounded-full">
              <Leaf size={35} />
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold">
            Welcome to Gouri Shankar Nursery
          </h2>

          <p className="text-white/85 mt-2 text-sm">
            Bring Nature Closer to Your Home
          </p>

        </div>

        <div className="p-5 sm:p-7 space-y-5">

          {/* About Project */}
          <div>
            <h3 className="text-lg font-bold text-[#244B35] flex items-center gap-2">
              <Leaf size={20} />
              About This Project
            </h3>

            <p className="text-gray-600 text-sm leading-6 mt-2">
              Gouri Shankar Nursery is an online nursery shopping
              platform where you can explore plants, seeds, pots,
              fertilizers, gardening tools and other gardening
              essentials for your home and garden.
            </p>
          </div>

          {/* Hosting Information */}
          <div>
            <h3 className="text-lg font-bold text-[#244B35] mb-3">
              Project Technology & Hosting
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

              <div className="border rounded-xl p-3 bg-green-50">
                <Globe className="text-green-700 mb-2" size={25} />
                <h4 className="font-semibold text-gray-800">
                  Frontend
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  React.js
                </p>
                <p className="text-sm font-semibold text-green-700">
                  Hosted on Vercel
                </p>
              </div>

              <div className="border rounded-xl p-3 bg-blue-50">
                <Server className="text-blue-700 mb-2" size={25} />
                <h4 className="font-semibold text-gray-800">
                  Backend
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  Java Spring Boot APIs
                </p>
                <p className="text-sm font-semibold text-blue-700">
                  Hosted on Render
                </p>
              </div>

              <div className="border rounded-xl p-3 bg-purple-50">
                <Database className="text-purple-700 mb-2" size={25} />
                <h4 className="font-semibold text-gray-800">
                  Database
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  MySQL
                </p>
                <p className="text-sm font-semibold text-purple-700">
                  Hosted on TiDB Cloud
                </p>
              </div>

            </div>
          </div>

          {/* Free Hosting Information */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">

            <h3 className="font-bold text-amber-800 flex items-center gap-2">
              <Info size={19} />
              Important Project Information
            </h3>

            <ul className="text-sm text-gray-700 space-y-2 mt-3">

              <li className="flex gap-2">
                <Clock size={17} className="shrink-0 mt-0.5 text-amber-700" />
                The backend may go to sleep after a period of inactivity
                because it uses a free hosting plan.
              </li>

              <li className="flex gap-2">
                <Server size={17} className="shrink-0 mt-0.5 text-amber-700" />
                The first request may take some extra time while
                the backend service starts again.
              </li>

              <li className="flex gap-2">
                <Database size={17} className="shrink-0 mt-0.5 text-amber-700" />
                Free hosting and database plans have usage limits.
                These limits may sometimes affect application
                performance or service availability.
              </li>

            </ul>
          </div>

          {/* Login Information */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">

            <h3 className="font-bold text-[#244B35] flex items-center gap-2">
              <ShoppingBag size={20} />
              Shopping & Login Information
            </h3>

            <p className="text-sm text-gray-700 mt-2 leading-6">
              You can browse and explore all products without
              logging in. However, login is mandatory to use
              the Buy Now and Checkout features.
            </p>

            <div className="flex items-center gap-2 mt-3 text-sm font-semibold text-green-800">
              <Lock size={17} />
              Login Required for Shopping
            </div>

          </div>

          {/* Continue Button */}
          <button
            onClick={closePopup}
            className="w-full bg-gradient-to-r from-[#16094A] to-[#65102F] hover:opacity-90 text-white font-semibold py-3 rounded-xl transition"
          >
            Continue to Website
          </button>

          <p className="text-center text-xs text-gray-400">
            Thank You for Visiting Gouri Shankar Nursery
          </p>

        </div>
      </div>
    </div>
  );
}

export default WelcomePopup;
