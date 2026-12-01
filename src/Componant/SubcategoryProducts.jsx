
import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";

function SubcategoryProducts() {

  const location = useLocation();

  const { product, category, dcategory } = location.state || {};

  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

    if (!product || !dcategory) {
      setProductList([]);
      setError("Category information is missing.");
      return;
    }

    setLoading(true);
    setError("");

    console.log("Filter Request:", {
      product,
      dcategory
    });

    axios.get("http://localhost:8062/product/filter", {
      params: {
        product: product,
        dcategory: dcategory
      }
    })
      .then((response) => {

        console.log("Filter Response:", response.data);

        setProductList(
          Array.isArray(response.data) ? response.data : []
        );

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

  }, [product, dcategory]);

  return (

    <div className="min-h-screen bg-[#F8F7F1] py-10">

      {/* Heading */}
      <div className="text-center mb-10 px-4">

        <p className="text-sm font-semibold uppercase tracking-[3px] text-[#548B57] mb-2">
          Discover Nature
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#244B35]">
          {category} - {dcategory}
        </h1>

        <p className="text-[#788579] mt-3 text-base">
          Explore our beautiful collection and bring nature closer to you
        </p>

        <div className="w-24 h-[3px] bg-[#286344] mx-auto mt-5 rounded-full"></div>

      </div>

      {/* Loading */}
      {loading && (
        <p className="text-[#286344] text-center text-xl font-semibold">
          Loading Products...
        </p>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="text-red-600 text-center text-xl">
          {error}
        </p>
      )}

      {/* Product Cards */}
      {!loading && !error && (

        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-5
          px-6
          md:px-8
          lg:px-10
        ">

          {productList.length > 0 ? (

            productList.map((item) => (

              <div
                key={item.id}
                className="w-full"
              >

                <div
                  className="
                    min-h-[420px]
                    bg-white
                    rounded-2xl
                    shadow-xl
                    hover:shadow-2xl
                    flex flex-col
                    overflow-hidden
                    border border-[#E8EDE5]
                    group
                    transition-all duration-300
                  "
                >

                  {/* Image */}
                  <div className="w-full h-64 overflow-hidden relative bg-[#F1F4ED]">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="
                        w-full h-full object-cover
                        transition-transform duration-700
                        group-hover:scale-110
                      "
                    />

                    <span className="
                      absolute top-3 left-3
                      bg-[#286344]
                      text-white
                      text-xs font-semibold
                      px-3 py-1
                      rounded-full
                    ">
                      {category || "Plant"}
                    </span>

                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-1">

                    <h2 className="text-xl font-semibold mt-2 text-gray-800">
                      {item.name}
                    </h2>

                    <p className="text-gray-500 mt-3 leading-6">
                      {item.tipInfo}
                    </p>

                    {/* Price + Buy */}
                    <div className="flex items-center justify-between mt-auto pt-5">

                      <p className="text-xl font-bold text-[#286344]">
                        ₹{item.price}
                      </p>

                      <Link
                        to="/payPage"
                        state={{ plant: item }}
                        className="
                          text-white
                          px-5 py-2
                          rounded-lg
                          font-semibold
                          shadow-md
                          bg-[#286344]
                          hover:bg-[#1F4D35]
                          transition-all duration-300
                          hover:scale-105
                          active:scale-95
                        "
                      >
                        Buy Now
                      </Link>

                    </div>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <p className="text-[#667568] text-xl text-center col-span-full">
              No Products Found!
            </p>

          )}

        </div>

      )}

    </div>
  );
}

export default SubcategoryProducts;
