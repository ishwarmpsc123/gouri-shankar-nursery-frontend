
import Logo from "../assets/Logo.png";
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  User,
  UserCircle,
  LogOut,
  ChevronDown,
  Leaf,
  Menu,
  X
} from "lucide-react";

import CommonPopup from "./CommonPopup.jsx";

function Navbar() {
  const [search, setSearch] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [showAccount, setShowAccount] = useState(false);
  const [showLoginMessage, setShowLoginMessage] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Scroll Navbar State
  const [showNavbar, setShowNavbar] = useState(true);

  const navigate = useNavigate();
  const accountRef = useRef(null);

  // Product Type Mapping
  const productTypeMap = {
    Plants: "plant",
    Seeds: "seed",
    Gardening: "gardenTools",
    Bulbs: "plant",
    Planters: "pot",
    "Soil & Fertilizer": "fertilizer",
    Gifts: "plant",
    Pebbles: "pot",
    Accessories: "gardenTools",
    "Corporate Gifting": "plant"
  };

  // Categories and Subcategories
  const categories = [
    {
      name: "Gardening",
      items: [
        "Gardening Tools",
        "Watering Equipment",
        "Garden Care",
        "Garden Decorations"
      ]
    },
    {
      name: "Plants",
      items: [
        "Indoor Plants",
        "Outdoor Plants",
        "Flowering Plants",
        "Air Purifying Plants",
        "Succulents & Cactus",
        "Medicinal Plants"
      ]
    },
    {
      name: "Seeds",
      items: [
        "Vegetable Seeds",
        "Flower Seeds",
        "Fruit Seeds",
        "Herb Seeds",
        "Organic Seeds"
      ]
    },
    {
      name: "Bulbs",
      items: [
        "Flower Bulbs",
        "Vegetable Bulbs",
        "Seasonal Bulbs"
      ]
    },
    {
      name: "Planters",
      items: [
        "Plastic Pots",
        "Ceramic Pots",
        "Hanging Pots",
        "Decorative Pots",
        "Grow Bags"
      ]
    },
    {
      name: "Soil & Fertilizer",
      items: [
        "Potting Soil",
        "Vermicompost",
        "Cocopeat",
        "Organic Fertilizer",
        "Neem Cake",
        "Plant Growth Booster"
      ]
    },
    {
      name: "Gifts",
      items: [
        "Plant Gifts",
        "Gift Combos",
        "Indoor Plant Gifts"
      ]
    },
    {
      name: "Pebbles",
      items: [
        "White Pebbles",
        "Colored Pebbles",
        "Decorative Stones"
      ]
    },
    {
      name: "Accessories",
      items: [
        "Gardening Tools",
        "Watering Cans",
        "Plant Stands",
        "Sprayers",
        "Garden Gloves"
      ]
    },
    {
      name: "Corporate Gifting",
      items: [
        "Office Plants",
        "Bulk Plant Orders",
        "Customized Plant Gifts"
      ]
    }
  ];

  // Scroll Up / Down Navbar
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 10) {
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY) {
        // खाली Scroll केल्यावर Navbar Hide
        setShowNavbar(false);
      } else if (currentScrollY < lastScrollY) {
        // वर Scroll केल्यावर Navbar Show
        setShowNavbar(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Login Status
  useEffect(() => {
    function updateLoginStatus() {
      setIsLoggedIn(!!localStorage.getItem("token"));
    }

    window.addEventListener("loginStatusChanged", updateLoginStatus);

    return () => {
      window.removeEventListener(
        "loginStatusChanged",
        updateLoginStatus
      );
    };
  }, []);

  // Close Account Dropdown Outside Click
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        accountRef.current &&
        !accountRef.current.contains(event.target)
      ) {
        setShowAccount(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  // Search
  function handleSearch(e) {
    e.preventDefault();
    console.log("Search:", search);
  }

  // My Profile
  function handleUserIconClick() {
    setShowAccount(false);

    const token = localStorage.getItem("token");

    if (token) {
      navigate("/profile");
    } else {
      setShowLoginMessage(true);
    }
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem("token");

    setIsLoggedIn(false);
    setShowAccount(false);
    setShowLoginMessage(false);

    window.dispatchEvent(new Event("loginStatusChanged"));

    navigate("/home", { replace: true });
  }

  // Login From Popup
  function handlePopupLogin() {
    setShowLoginMessage(false);
    navigate("/login");
  }

  // Subcategory Click
  function handleSubcategoryClick(category, subcategory) {
    setActiveCategory(null);
    setShowMobileMenu(false);

    const selectedProduct = productTypeMap[category];

    if (!selectedProduct) {
      console.log("Product mapping not available:", category);
      return;
    }

    navigate("/subcategory", {
      state: {
        category: category,
        product: selectedProduct,
        dcategory: subcategory
      }
    });
  }

  // Category Click
  function handleCategoryClick(categoryName) {
    setActiveCategory((previousCategory) =>
      previousCategory === categoryName ? null : categoryName
    );
  }

  // Category Subcategory List
  function renderSubcategories(category) {
    return (
      <div>

        {/* Dropdown Heading */}
        <div className="flex items-center gap-2 mb-5">
          <Leaf className="text-[#286344]" size={24} />

          <h2 className="text-xl font-bold text-[#263D30]">
            Explore {category.name}
          </h2>
        </div>

        {/* Subcategories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">

          {category.items.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() =>
                handleSubcategoryClick(category.name, item)
              }
              className="flex items-center gap-2 p-3 rounded-lg
              text-[#405B49] hover:bg-[#E8F1E5]
              hover:text-[#286344] transition group text-left"
            >
              <Leaf
                size={16}
                className="text-[#548B57] group-hover:scale-110 transition shrink-0"
              />

              <span className="font-medium text-sm">
                {item}
              </span>
            </button>
          ))}

        </div>

        {/* Dropdown Footer */}
        <div className="mt-5 pt-4 border-t border-[#DCE8D9]">
          <p className="text-sm text-[#718477]">
            Explore our {category.name} collection
          </p>
        </div>

      </div>
    );
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#F8F7F1] shadow-md
      transition-transform duration-300 ease-in-out
      ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}
    >

      {/* Main Navbar */}
      <div className="flex flex-wrap items-center justify-between px-3 sm:px-5 md:px-10 py-2 gap-3 md:gap-6">

        {/* Logo */}
        <Link
          to="/home"
          className="flex items-center gap-1 sm:gap-2 shrink-0"
        >
          <img
            src={Logo}
            alt="Gouri Shankar Nursery Logo"
            className="w-14 h-12 sm:w-20 sm:h-14 md:w-24 md:h-16 object-contain"
          />

          <span className="text-sm sm:text-lg md:text-2xl font-bold whitespace-nowrap">
            <span className="text-[#244B35]">
              Gouri Shankar
            </span>

            <span className="text-[#263D30] ml-1">
              Nursery
            </span>
          </span>
        </Link>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="order-3 md:order-none flex flex-1 basis-full md:basis-auto max-w-full md:max-w-md h-10 bg-white border border-[#DCE8D9] rounded-lg shadow-sm overflow-hidden"
        >
          <input
            type="text"
            placeholder="What are you looking for?"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-0 px-3 sm:px-4 outline-none text-sm text-[#263D30] placeholder:text-gray-400"
          />

          <button
            type="submit"
            className="bg-[#286344] text-white px-4 sm:px-5 hover:bg-[#1F4D35] transition"
          >
            <span className="text-2xl">⌕</span>
          </button>
        </form>

        {/* User Icon + Account */}
        <div className="flex items-center gap-2 sm:gap-4 md:gap-7 shrink-0">

          {/* User Profile Icon */}
          <button
            type="button"
            onClick={handleUserIconClick}
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#C8D8C5] text-[#286344] hover:bg-[#E8F1E5] hover:text-[#164B35] transition duration-200"
            title="My Profile"
          >
            <UserCircle size={22} />
          </button>

          {/* Account Dropdown */}
          <div className="relative" ref={accountRef}>

            <button
              type="button"
              onClick={() => setShowAccount(!showAccount)}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg border border-[#C8D8C5] text-[#263D30] font-medium text-xs sm:text-sm hover:bg-[#E8F1E5] hover:text-[#164B35] transition duration-200"
            >
              <User size={17} />
              <span>Account</span>
              <ChevronDown size={15} />
            </button>

            {showAccount && (
              <div className="absolute right-0 top-full mt-3 w-40 sm:w-44 bg-[#FAFCF7] rounded-xl shadow-xl border border-[#DCE8D9] overflow-hidden z-[110]">

                <button
                  type="button"
                  onClick={() => {
                    setShowAccount(false);
                    navigate("/login");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-[#286344] font-semibold hover:bg-[#E8F1E5] transition"
                >
                  <UserCircle size={18} />
                  Login
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-600 font-semibold hover:bg-red-50 transition"
                >
                  <LogOut size={18} />
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </div>

      {/* Categories + Mega Dropdown Wrapper */}
      <div
        className="relative"
        onMouseLeave={() => setActiveCategory(null)}
      >

        {/* Desktop Categories Navbar */}
        <nav className="hidden md:block px-4 lg:px-8 py-3 bg-white border-t border-[#E8EDE5]">

          <div className="flex items-center justify-between gap-3 lg:gap-5">

            {categories.map((category) => (
              <div key={category.name}>

                <button
                  type="button"
                  onClick={() => handleCategoryClick(category.name)}
                  className={`flex items-center gap-1 text-xs lg:text-sm font-medium whitespace-nowrap transition ${
                    activeCategory === category.name
                      ? "text-[#286344]"
                      : "text-[#263D30] hover:text-[#286344]"
                  }`}
                >
                  {category.name}

                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      activeCategory === category.name
                        ? "rotate-180"
                        : ""
                    }`}
                  />

                </button>

              </div>
            ))}

          </div>

        </nav>

        {/* Mobile Categories Header */}
        <div className="md:hidden bg-white border-t border-[#E8EDE5]">

          <button
            type="button"
            onClick={() => {
              setShowMobileMenu(!showMobileMenu);
              setActiveCategory(null);
            }}
            className="w-full flex items-center justify-between px-5 py-3 text-[#263D30] font-semibold"
          >
            <span className="flex items-center gap-2">
              {showMobileMenu ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}

              Categories
            </span>

            <ChevronDown
              size={18}
              className={`transition-transform duration-200 ${
                showMobileMenu ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Mobile Category List */}
          {showMobileMenu && (
            <div className="bg-[#FAFCF7] border-t border-[#E8EDE5] p-3">

              <div className="grid grid-cols-2 gap-2">

                {categories.map((category) => (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() => handleCategoryClick(category.name)}
                    className={`flex items-center justify-between gap-1 px-3 py-3 rounded-lg text-left text-sm font-medium transition ${
                      activeCategory === category.name
                        ? "bg-[#E8F1E5] text-[#286344]"
                        : "text-[#263D30] hover:bg-[#E8F1E5]"
                    }`}
                  >
                    <span>{category.name}</span>

                    <ChevronDown
                      size={15}
                      className={`shrink-0 transition-transform ${
                        activeCategory === category.name
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>
                ))}

              </div>

              {/* Mobile Subcategory Dropdown */}
              {activeCategory && (
                <div className="mt-3 p-4 bg-white rounded-xl border border-[#DCE8D9] shadow-sm">

                  {categories
                    .filter((category) => category.name === activeCategory)
                    .map((category) => (
                      <div key={category.name}>
                        {renderSubcategories(category)}
                      </div>
                    ))}

                </div>
              )}

            </div>
          )}

        </div>

        {/* Desktop Mega Dropdown */}
        {activeCategory && (
          <div className="hidden md:block absolute top-full left-0 w-full bg-[#FAFCF7] shadow-2xl border-t-2 border-[#C8D8C5] z-[100] p-6 lg:p-8">

            {categories
              .filter((category) => category.name === activeCategory)
              .map((category) => (
                <div key={category.name}>
                  {renderSubcategories(category)}
                </div>
              ))}

          </div>
        )}

      </div>

      {/* Reusable Login Popup */}
      {showLoginMessage && (
        <CommonPopup
          title="Login Required"
          message="You haven't logged in. We cannot show your profile. Please login to view your account details."
          buttonText="Login Now"
          onButtonClick={handlePopupLogin}
          onClose={() => setShowLoginMessage(false)}
        />
      )}

    </header>
  );
}

export default Navbar;
