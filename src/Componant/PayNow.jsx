
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Minus, Plus, ArrowLeft, CreditCard } from "lucide-react";
import axios from "axios";

import CommonPopup from "./CommonPopup.jsx";
import LeftBar from "./LeftBar.jsx";
import { PRODUCT_API } from "../api.js";

function PayNow() {

  const location = useLocation();
  const navigate = useNavigate();

  const plant = location.state?.plant;

  const [quantity, setQuantity] = useState(1);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);

  // Reset quantity when product changes
  useEffect(() => {
    setQuantity(1);
    setShowLoginPopup(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [plant?.id]);

  // Fetch Related Products
  useEffect(() => {

    const productEndpoints = [
      { url: "/product/plant/all", category: "Plants" },
      { url: "/product/pot/all", category: "Pots" },
      { url: "/product/gardenTools/all", category: "Gardening Tools" },
      { url: "/product/fertilizer/all", category: "Fertilizers" },
      { url: "/product/pestControl/all", category: "Pest Control" },
      { url: "/product/seed/all", category: "Seeds" }
    ];

    const fetchRelatedProducts = async () => {

      try {

        const responses = await Promise.allSettled(
          productEndpoints.map((item) =>
            axios.get(`${PRODUCT_API}${item.url}`)
          )
        );

        const allProducts = [];

        responses.forEach((response, index) => {

          if (response.status === "fulfilled") {

            const products = response.value.data;

            if (Array.isArray(products)) {

              const category = productEndpoints[index].category;

              products.forEach((product) => {

                if (String(product.id) !== String(plant?.id)) {

                  allProducts.push({
                    ...product,
                    displayCategory: category
                  });

                }

              });

            }

          } else {
            console.log("Related product fetch error:", response.reason);
          }

        });

        // Maximum 2 products from each category
        const selectedProducts = [];

        productEndpoints.forEach((item) => {

          const categoryProducts = allProducts
            .filter((product) => product.displayCategory === item.category)
            .slice(0, 2);

          selectedProducts.push(...categoryProducts);

        });

        setRelatedProducts(selectedProducts);

      } catch (error) {
        console.log("Related Products Error:", error);
      }

    };

    if (plant) {
      fetchRelatedProducts();
    }

  }, [plant?.id]);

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

  // Open selected related product PayNow page
  function handleViewProduct(product) {

    navigate("/payPage", {
      state: {
        plant: product
      }
    });

  }

  return (

    <div className="w-full max-w-[1500px] mx-auto mt-6 px-1 min-[380px]:px-1.5 sm:px-4 md:px-6 pb-10 overflow-x-clip">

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

      {/* MAIN PRODUCT SECTION */}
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

      {/* RELATED PRODUCTS SECTION */}
      <section className="mt-7">

        {/* FULL WIDTH HEADING */}
        <div className="text-center mb-8">

          <p className="text-sm font-semibold tracking-[3px] uppercase text-[#548B57] mb-2">
            Explore More
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-[#244B35]">
            You May Also Like
          </h2>

          <p className="text-sm text-[#788579] mt-2">
            Discover more products for your beautiful garden
          </p>

          <div className="w-20 h-1 bg-[#548B57] rounded-full mx-auto mt-4"></div>

        </div>

        {/* SIDEBAR AND PRODUCT IMAGES */}
        <div className="
          max-w-[1500px]
          mx-auto
          px-0
          flex
          items-start
          gap-1.5
          sm:gap-5
          lg:gap-6
        ">

          {/* LEFT SIDEBAR */}
          <aside
            className="
              w-[110px]
              min-[380px]:w-[115px]
              sm:w-[175px]
              lg:w-[190px]
              shrink-0
              sticky
              top-20
              self-start
              h-[calc(100vh-85px)]
              overflow-y-auto
              overflow-x-hidden
              custom-sidebar-scroll
              pt-6
              pb-3
            "
          >
            <LeftBar />
          </aside>

          {/* RIGHT SIDE RELATED PRODUCTS */}
          <div className="flex-1 min-w-0">

            {relatedProducts.length === 0 ? (

              <p className="text-center text-gray-500 py-10">
                No related products available yet.
              </p>

            ) : (

              <div className="
                w-full
                max-w-[1150px]
                grid
                grid-cols-3
                gap-1
                min-[380px]:gap-1.5
                sm:gap-3
                lg:gap-6
                items-stretch
                min-w-0
              ">

                {relatedProducts.map((product, index) => (

                  <div
                    key={`${product.displayCategory}-${product.id}-${index}`}
                    className="
                      w-full
                      min-w-0
                      h-[245px]
                      min-[380px]:h-[265px]
                      sm:h-[390px]
                      lg:h-[430px]
                      bg-white
                      rounded-md
                      sm:rounded-2xl
                      shadow-sm
                      sm:shadow-lg
                      hover:shadow-2xl
                      flex
                      flex-col
                      overflow-hidden
                      border
                      border-[#E8EDE5]
                      group
                      transition-all
                      duration-300
                      sm:hover:-translate-y-2
                    "
                  >

                    {/* Product Image */}
                    <div className="
                      w-full
                      h-[90px]
                      min-[380px]:h-[100px]
                      sm:h-[210px]
                      lg:h-[265px]
                      shrink-0
                      overflow-hidden
                      relative
                      bg-[#F1F4ED]
                    ">

                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover
                        transition-transform duration-500
                        group-hover:scale-110"
                      />

                      <span className="
                        absolute
                        top-1
                        left-1
                        sm:top-3
                        sm:left-3
                        bg-[#286344]
                        text-white
                        text-[5px]
                        min-[380px]:text-[6px]
                        sm:text-xs
                        font-semibold
                        px-1
                        sm:px-3
                        py-0.5
                        sm:py-1.5
                        rounded-full
                        max-w-[95%]
                        truncate
                      ">
                        {product.displayCategory}
                      </span>

                    </div>

                    {/* Product Details */}
                    <div className="
                      px-1
                      min-[380px]:px-1.5
                      sm:px-4
                      py-1.5
                      min-[380px]:py-2
                      sm:py-3
                      flex
                      flex-col
                      flex-1
                      min-h-0
                      min-w-0
                    ">

                      <h3 className="
                        text-[7px]
                        min-[380px]:text-[8px]
                        sm:text-base
                        lg:text-lg
                        font-bold
                        text-[#263D30]
                        line-clamp-2
                        leading-tight
                        break-words
                      ">
                        {product.name}
                      </h3>

                      <p className="
                        text-[6px]
                        min-[380px]:text-[7px]
                        sm:text-xs
                        lg:text-sm
                        text-gray-500
                        mt-1
                        leading-tight
                        sm:leading-5
                        line-clamp-2
                        break-words
                      ">
                        {product.tipInfo ||
                          product.description ||
                          "Beautiful products for your garden."}
                      </p>

                      <div className="
                        flex
                        items-center
                        justify-between
                        gap-1
                        mt-auto
                        pt-1
                        sm:pt-3
                        border-t
                        border-[#E8EDE5]
                      ">

                        <p className="
                          text-[8px]
                          min-[380px]:text-[9px]
                          sm:text-xl
                          lg:text-2xl
                          font-bold
                          text-[#286344]
                          min-w-0
                          truncate
                        ">
                          ₹{product.price}
                        </p>

                        <button
                          onClick={() => handleViewProduct(product)}
                          className="
                            bg-[#286344]
                            hover:bg-[#1F4D35]
                            text-white
                            px-1
                            min-[380px]:px-1.5
                            sm:px-4
                            lg:px-5
                            py-1
                            sm:py-2.5
                            rounded
                            sm:rounded-lg
                            text-[6px]
                            min-[380px]:text-[7px]
                            sm:text-sm
                            font-semibold
                            shadow-md
                            transition-all
                            duration-300
                            shrink-0
                            text-center
                            whitespace-nowrap
                          "
                        >
                          View
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </section>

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

      {/* Sidebar Scrollbar */}
      <style>{`
        .custom-sidebar-scroll {
          scrollbar-width: thin;
          scrollbar-color: #A9C5A5 transparent;
          -webkit-overflow-scrolling: touch;
          backface-visibility: hidden;
        }

        .custom-sidebar-scroll::-webkit-scrollbar {
          width: 5px;
        }

        .custom-sidebar-scroll::-webkit-scrollbar-thumb {
          background: #A9C5A5;
          border-radius: 10px;
        }

        .custom-sidebar-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
      `}</style>

    </div>
  );
}

export default PayNow;
