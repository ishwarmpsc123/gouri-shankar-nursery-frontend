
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
  const [showNavbar, setShowNavbar] = useState(true);

  // Navbar height
  const [navbarHeight, setNavbarHeight] = useState(0);

  const navigate = useNavigate();

  const accountRef = useRef(null);
  const headerRef = useRef(null);

  // Measure Navbar Height
  useEffect(() => {

    function updateNavbarHeight() {
      if (headerRef.current) {
        setNavbarHeight(headerRef.current.offsetHeight);
      }
    }

    updateNavbarHeight();

    window.addEventListener("resize", updateNavbarHeight);

    const resizeObserver = new ResizeObserver(updateNavbarHeight);

    if (headerRef.current) {
      resizeObserver.observe(headerRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateNavbarHeight);
      resizeObserver.disconnect();
    };

  }, []);

  // Subcategory Wise Product Mapping
  const subcategoryProductMap = {

    // Plants
    "Indoor Plants": "plant",
    "Outdoor Plants": "plant",
    "Flowering Plants": "plant",
    "Air Purifying Plants": "plant",
    "Succulents & Cactus": "plant",
    "Medicinal Plants": "plant",

    // Seeds
    "Vegetable Seeds": "seed",
    "Flower Seeds": "seed",
    "Fruit Seeds": "seed",
    "Herb Seeds": "seed",
    "Organic Seeds": "seed",

    // Gardening
    "Gardening Tools": "gardenTools",
    "Watering Equipment": "gardenTools",
    "Garden Care": "gardenTools",
    "Garden Decorations": "gardenTools",

    // Bulbs
    "Flower Bulbs": "plant",
    "Vegetable Bulbs": "plant",
    "Seasonal Bulbs": "plant",

    // Planters
    "Plastic Pots": "pot",
    "Ceramic Pots": "pot",
    "Hanging Pots": "pot",
    "Decorative Pots": "pot",
    "Grow Bags": "pot",

    // Soil & Fertilizer
    "Potting Soil": "fertilizer",
    "Vermicompost": "fertilizer",
    "Cocopeat": "fertilizer",
    "Organic Fertilizer": "fertilizer",
    "Neem Cake": "fertilizer",
    "Plant Growth Booster": "fertilizer",

    // Gifts
    "Plant Gifts": "plant",
    "Gift Combos": "plant",
    "Indoor Plant Gifts": "plant",

    // Pebbles
    "White Pebbles": "pot",
    "Colored Pebbles": "pot",
    "Decorative Stones": "pot",

    // Accessories
    "Watering Cans": "gardenTools",
    "Plant Stands": "gardenTools",
    "Sprayers": "pestControl",
    "Garden Gloves": "gardenTools",

    // Corporate Gifting
    "Office Plants": "plant",
    "Bulk Plant Orders": "plant",
    "Customized Plant Gifts": "plant"

  };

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
        setShowNavbar(false);
      } else if (currentScrollY < lastScrollY) {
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

    const selectedProduct = subcategoryProductMap[subcategory];

    if (!selectedProduct) {
      console.log("Product mapping not available:", subcategory);
      return;
    }

    console.log("Selected Subcategory:", {
      category,
      subcategory,
      product: selectedProduct
    });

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

        <div className="flex items-center gap-2 mb-5">

          <Leaf className="text-[#286344] shrink-0" size={24} />

          <h2 className="text-lg sm:text-xl font-bold text-[#263D30]">
            Explore {category.name}
          </h2>

        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">

          {category.items.map((item) => (

            <button
              key={item}
              type="button"
              onClick={() =>
                handleSubcategoryClick(category.name, item)
              }
              className="
                flex items-center gap-2 p-3 rounded-lg
                text-[#405B49] hover:bg-[#E8F1E5]
                hover:text-[#286344] transition group text-left
                w-full min-w-0
              "
            >

              <Leaf
                size={16}
                className="
                  text-[#548B57]
                  group-hover:scale-110
                  transition
                  shrink-0
                "
              />

              <span className="font-medium text-sm break-words">
                {item}
              </span>

            </button>

          ))}

        </div>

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
      ref={headerRef}
      className={`
        sticky top-0 z-50 w-full max-w-full
        bg-[#F8F7F1] shadow-md
        transition-transform duration-300 ease-in-out
        ${showNavbar ? "translate-y-0" : "-translate-y-full"}
      `}
    >

      {/* MAIN NAVBAR */}
      <div className="
        flex flex-wrap md:flex-nowrap
        items-center justify-between
        w-full min-w-0
        px-2 min-[380px]:px-3 sm:px-5 md:px-6 lg:px-10
        py-2 gap-x-2 sm:gap-x-3 md:gap-x-4 lg:gap-x-6
        gap-y-2 sm:gap-y-3
      ">

        {/* LOGO */}
        <Link
          to="/"
          className="
            flex items-center gap-1 sm:gap-2
            shrink-0 min-w-0
          "
        >

          <img
            src={Logo}
            alt="Gouri Shankar Nursery Logo"
            className="
              w-11 h-10 sm:w-16 sm:h-14
              md:w-20 md:h-16 lg:w-24 lg:h-16
              object-contain shrink-0
            "
          />

          <span className="
            text-[11px] min-[380px]:text-xs
            sm:text-lg md:text-xl lg:text-2xl
            font-bold whitespace-nowrap
          ">

            <span className="text-[#244B35]">
              Gouri Shankar
            </span>

            <span className="text-[#263D30] ml-1">
              Nursery
            </span>

          </span>

        </Link>

        {/* SEARCH BAR - ORIGINAL POSITION */}
        <form
          onSubmit={handleSearch}
          className="
            order-3 md:order-none
            flex flex-1 basis-full md:basis-auto
            min-w-0 w-full md:w-auto
            max-w-full md:max-w-md
            h-10 sm:h-11
            bg-white border border-[#DCE8D9]
            rounded-lg shadow-sm overflow-hidden
          "
        >

          <input
            type="text"
            placeholder="What are you looking for?"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              flex-1 min-w-0 px-3 sm:px-4
              outline-none text-sm text-[#263D30]
              placeholder:text-gray-400
            "
          />

          <button
            type="submit"
            className="
              shrink-0 bg-[#286344] text-white px-4 sm:px-5
              hover:bg-[#1F4D35] transition
            "
          >
            <span className="text-2xl">⌕</span>
          </button>

        </form>

        {/* USER ICON + ACCOUNT */}
        <div className="
          flex items-center gap-1.5 sm:gap-3 md:gap-4 lg:gap-7
          shrink-0
        ">

          {/* PROFILE ICON */}
          <button
            type="button"
            onClick={handleUserIconClick}
            className="
              flex items-center justify-center
              w-8 h-8 sm:w-10 sm:h-10
              rounded-full border border-[#C8D8C5]
              text-[#286344] hover:bg-[#E8F1E5]
              hover:text-[#164B35] transition duration-200
            "
            title="My Profile"
          >
            <UserCircle size={22} />
          </button>

          {/* ACCOUNT DROPDOWN */}
          <div className="relative" ref={accountRef}>

            <button
              type="button"
              onClick={() => setShowAccount(!showAccount)}
              className="
                flex items-center gap-1 sm:gap-2
                px-2 min-[380px]:px-2.5 sm:px-4
                py-2 rounded-lg
                border border-[#C8D8C5] text-[#263D30]
                font-medium text-[11px] min-[380px]:text-xs sm:text-sm
                hover:bg-[#E8F1E5] hover:text-[#164B35]
                transition duration-200
              "
            >

              <User size={17} />

              <span>Account</span>

              <ChevronDown size={15} />

            </button>

            {showAccount && (

              <div className="
                absolute right-0 top-full mt-2 sm:mt-3
                w-36 sm:w-44 bg-[#FAFCF7]
                rounded-xl shadow-xl border border-[#DCE8D9]
                overflow-hidden z-[110]
              ">

                <button
                  type="button"
                  onClick={() => {
                    setShowAccount(false);
                    navigate("/login");
                  }}
                  className="
                    w-full flex items-center gap-3
                    px-3 sm:px-4 py-3 text-[#286344]
                    text-sm font-semibold
                    hover:bg-[#E8F1E5] transition
                  "
                >

                  <UserCircle size={18} />
                  Login

                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="
                    w-full flex items-center gap-3
                    px-3 sm:px-4 py-3 text-red-600
                    text-sm font-semibold
                    hover:bg-red-50 transition
                  "
                >

                  <LogOut size={18} />
                  Logout

                </button>

              </div>

            )}

          </div>

        </div>

      </div>

      {/* CATEGORIES + MEGA DROPDOWN */}
      <div
        className="relative w-full"
        onMouseLeave={() => setActiveCategory(null)}
      >

        {/* DESKTOP CATEGORIES */}
        <nav className="
          hidden md:block w-full
          bg-white border-t border-[#E8EDE5]
        ">

          <div
            className="
              flex items-center justify-between
              gap-3 lg:gap-5
              px-3 lg:px-8 py-3
              overflow-x-auto
            "
            style={{ scrollbarWidth: "none" }}
          >

            {categories.map((category) => (

              <div key={category.name} className="shrink-0">

                <button
                  type="button"
                  onClick={() => handleCategoryClick(category.name)}
                  className={`
                    flex items-center gap-1
                    text-xs lg:text-sm font-medium
                    whitespace-nowrap transition
                    ${
                      activeCategory === category.name
                        ? "text-[#286344]"
                        : "text-[#263D30] hover:text-[#286344]"
                    }
                  `}
                >

                  {category.name}

                  <ChevronDown
                    size={14}
                    className={`
                      transition-transform duration-200
                      ${
                        activeCategory === category.name
                          ? "rotate-180"
                          : ""
                      }
                    `}
                  />

                </button>

              </div>

            ))}

          </div>

        </nav>

        {/* MOBILE CATEGORIES HEADER */}
        <div className="md:hidden bg-white border-t border-[#E8EDE5]">

          <button
            type="button"
            onClick={() => {
              setShowMobileMenu(!showMobileMenu);
              setActiveCategory(null);
            }}
            className="
              w-full flex items-center justify-between
              px-3 min-[380px]:px-5 py-3
              text-[#263D30] font-semibold
            "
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
              className={`
                transition-transform duration-200
                ${showMobileMenu ? "rotate-180" : ""}
              `}
            />

          </button>

          {/* MOBILE CATEGORY LIST */}
          {showMobileMenu && (

            <div className="
              bg-[#FAFCF7] border-t border-[#E8EDE5]
              p-2 min-[380px]:p-3
            ">

              <div className="grid grid-cols-2 gap-2">

                {categories.map((category) => (

                  <button
                    key={category.name}
                    type="button"
                    onClick={() => handleCategoryClick(category.name)}
                    className={`
                      flex items-center justify-between gap-1
                      min-w-0 px-2 min-[380px]:px-3
                      py-3 rounded-lg text-left
                      text-xs min-[380px]:text-sm
                      font-medium transition
                      ${
                        activeCategory === category.name
                          ? "bg-[#E8F1E5] text-[#286344]"
                          : "text-[#263D30] hover:bg-[#E8F1E5]"
                      }
                    `}
                  >

                    <span className="break-words">
                      {category.name}
                    </span>

                    <ChevronDown
                      size={15}
                      className={`
                        shrink-0 transition-transform
                        ${
                          activeCategory === category.name
                            ? "rotate-180"
                            : ""
                        }
                      `}
                    />

                  </button>

                ))}

              </div>

              {/* MOBILE SUBCATEGORY DROPDOWN */}
              {activeCategory && (

                <div className="
                  mt-3 p-3 min-[380px]:p-4
                  bg-white rounded-xl
                  border border-[#DCE8D9] shadow-sm
                  max-h-[55vh] overflow-y-auto
                ">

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

        {/* DESKTOP MEGA DROPDOWN */}
        {activeCategory && (

          <div className="
            hidden md:block absolute top-full left-0
            w-full max-h-[70vh] overflow-y-auto
            bg-[#FAFCF7] shadow-2xl
            border-t-2 border-[#C8D8C5]
            z-[100] p-5 lg:p-8
          ">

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

      {/* LOGIN REQUIRED POPUP */}
      {showLoginMessage && (

        <CommonPopup
          title="Login Required"
          message="You haven't logged in. We cannot show your profile. Please login to view your account details."
          buttonText="Login Now"
          onButtonClick={handlePopupLogin}
          onClose={() => setShowLoginMessage(false)}
          topOffset={navbarHeight}
        />

      )}

    </header>

  );

}

export default Navbar;
