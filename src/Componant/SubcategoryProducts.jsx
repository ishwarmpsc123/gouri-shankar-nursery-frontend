
import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";
import { PRODUCT_API } from "../api.js";
import LeftBar from "./LeftBar.jsx";

function SubcategoryProducts() {

  const location = useLocation();

  const { product, category, dcategory } = location.state || {};

  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

    // Check category information
    if (!product || !dcategory) {
      setProductList([]);
      setError("Category information is missing.");
      return;
    }

    setLoading(true);
    setError("");

    // Same API for all categories
    const apiUrl = `${PRODUCT_API}/product/filter`;

    const params = {
      product: product,
      dcategory: dcategory
    };

    console.log("Filter Request:", {
      category,
      product,
      dcategory,
      apiUrl,
      params
    });

    axios.get(apiUrl, { params })

      .then((response) => {

        console.log("Filter Response:", response.data);

        setProductList(
          Array.isArray(response.data) ? response.data : []
        );

        if (
          !Array.isArray(response.data) ||
          response.data.length === 0
        ) {
          setError("");
        }

      })

      .catch((error) => {

        console.log("Error:", error);
        console.log("Status:", error.response?.status);
        console.log("Response:", error.response?.data);

        setProductList([]);
        setError("Unable to load products. Please try again.");

      })

      .finally(() => {
        setLoading(false);
      });

  }, [product, dcategory, category]);

  return (

    <div className="
      min-h-screen
      bg-[#F8F7F1]
      -mt-10
      pb-16
      overflow-x-clip
    ">

      <div className="
        max-w-[1500px]
        mx-auto
        px-1
        min-[380px]:px-1.5
        sm:px-4
        md:px-6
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

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 flex flex-col items-center">

          {/* PAGE TITLE */}
          <div className="w-full max-w-[1150px] pt-12 px-2">

            <div className="text-center">

              <p className="text-sm font-semibold tracking-[3px] uppercase text-[#548B57] mb-2">
                Discover Nature
              </p>

              <h1 className="text-2xl md:text-3xl font-bold text-[#244B35]">
                {category} - {dcategory}
              </h1>

              <p className="text-sm text-[#788579] mt-2">
                Explore our beautiful collection and bring nature closer to you
              </p>

              <div className="w-20 h-1 bg-[#548B57] rounded-full mx-auto mt-4"></div>

              <div className="w-full h-[1px] bg-[#DCE8D9] mt-6"></div>

            </div>

          </div>

          {/* PRODUCT SECTION */}
          <section className="w-full max-w-[1150px] mx-auto mt-10">

            {/* LOADING */}
            {loading && (
              <p className="text-[#286344] text-center text-xl font-semibold py-16">
                Loading Products...
              </p>
            )}

            {/* ERROR */}
            {!loading && error && (
              <p className="text-red-600 text-center text-lg py-16">
                {error}
              </p>
            )}

            {/* PRODUCT LIST */}
            {!loading && !error && (

              productList.length === 0 ? (

                <p className="text-center text-[#667568] py-16 text-lg">
                  No Products Found!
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

                  {productList.map((item) => (

                    <div
                      key={item.id}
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

                      {/* PRODUCT IMAGE */}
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
                          src={item.image}
                          alt={item.name}
                          className="
                            w-full h-full
                            object-cover
                            transition-transform duration-700
                            group-hover:scale-110
                          "
                        />

                        <div className="absolute top-1 left-1 sm:top-3 sm:left-3">

                          <span className="
                            flex items-center gap-1
                            bg-[#E8F1E5]
                            text-[#286344]
                            text-[6px]
                            min-[380px]:text-[7px]
                            sm:text-xs
                            font-semibold
                            px-1
                            sm:px-3
                            py-0.5
                            sm:py-1.5
                            rounded-full
                            shadow-md
                          ">
                            {category || "Plant"}
                          </span>

                        </div>

                      </div>

                      {/* PRODUCT DETAILS */}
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

                        <h2 className="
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
                          {item.name}
                        </h2>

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
                          {item.tipInfo ||
                            item.description ||
                            "Bring freshness and natural beauty to your home."}
                        </p>

                        {/* PRICE AND BUY BUTTON */}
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

                          <div className="min-w-0">

                            <p className="hidden sm:block text-xs text-gray-400 font-medium">
                              Price
                            </p>

                            <p className="
                              text-[8px]
                              min-[380px]:text-[9px]
                              sm:text-xl
                              lg:text-2xl
                              font-bold
                              text-[#286344]
                              truncate
                            ">
                              ₹{item.price}
                            </p>

                          </div>

                          <Link
                            to="/payPage"
                            state={{ plant: item }}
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
                              text-center
                              shrink-0
                              whitespace-nowrap
                            "
                          >
                            Buy Now
                          </Link>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>

              )

            )}

          </section>

        </main>

      </div>

      {/* SIDEBAR SCROLLBAR */}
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

export default SubcategoryProducts;
