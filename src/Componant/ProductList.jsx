
import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductForm from "./ProductForm.jsx";
import LeftBar from "./LeftBar.jsx";
import axios from "axios";
import { PRODUCT_API } from "../api.js";

function ProductList() {
  const location = useLocation();

  const [showForm, setShowForm] = useState(
    location.state?.openForm || false
  );

  const [productList, setProductList] = useState([]);

  // Get All Plants
  function getPlants() {
    axios
      .get(`${PRODUCT_API}/product/plant/all`)
      .then((response) => {
        const data = response.data;

        if (Array.isArray(data)) {
          setProductList(data);
        } else if (Array.isArray(data?.data)) {
          setProductList(data.data);
        } else if (Array.isArray(data?.content)) {
          setProductList(data.content);
        } else {
          setProductList([]);
        }
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }

  useEffect(() => {
    getPlants();
  }, []);

  // Refresh Product List After Submit
  function addProduct() {
    getPlants();
    setShowForm(false);
  }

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

        {/* LEFT SIDEBAR - STICKY + INDEPENDENT SCROLL */}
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
        <main className="
          flex-1
          min-w-0
          flex flex-col
          items-center
        ">

          {/* HEADER */}
          <div className="
            w-full
            max-w-[1150px]
            pt-12
            min-w-0
          ">

            {/* MOBILE HEADER */}
            <div className="
              sm:hidden
              flex flex-col
              items-center
              gap-2
            ">

              <h1 className="
                w-full
                text-center
                text-xs
                min-[380px]:text-sm
                font-bold
                text-[#244B35]
                leading-tight
              ">
                Welcome to Gouri Shankar Nursery
              </h1>

              <div className="
                w-full
                flex items-center
                justify-between
                gap-1
              ">

                <button
                  onClick={() => setShowForm(true)}
                  className="
                    shrink-0
                    bg-[#286344]
                    hover:bg-[#1F4D35]
                    text-white
                    font-semibold
                    text-[8px]
                    min-[380px]:text-[9px]
                    px-1.5
                    min-[380px]:px-2
                    py-2
                    rounded-md
                    shadow-sm
                  "
                >
                  + Add Plant
                </button>

                <button
                  className="
                    shrink-0
                    bg-[#E8F1E5]
                    hover:bg-[#DCEAD7]
                    text-[#286344]
                    border border-[#DCE8E5]
                    font-semibold
                    text-[8px]
                    min-[380px]:text-[9px]
                    px-1.5
                    min-[380px]:px-2
                    py-2
                    rounded-md
                    shadow-sm
                  "
                >
                  Edit Plant
                </button>

              </div>

              <p className="
                text-[#667568]
                text-[7px]
                min-[380px]:text-[8px]
                text-center
                leading-tight
              ">
                Bring Nature Home – Explore Our Beautiful Plants
              </p>

            </div>

            {/* TABLET AND LAPTOP HEADER */}
            <div className="hidden sm:block">

              <div className="
                flex items-center
                justify-between
                gap-3
              ">

                <button
                  onClick={() => setShowForm(true)}
                  className="
                    shrink-0
                    bg-[#286344]
                    hover:bg-[#1F4D35]
                    text-white
                    font-semibold
                    text-sm
                    px-4
                    py-2.5
                    rounded-lg
                    shadow-sm
                    transition duration-300
                  "
                >
                  + Add Plant
                </button>

                <h1 className="
                  flex-1
                  min-w-0
                  text-center
                  text-xl
                  md:text-3xl
                  font-bold
                  text-[#244B35]
                  tracking-wide
                ">
                  Welcome to Gouri Shankar Nursery
                </h1>

                <button
                  className="
                    shrink-0
                    bg-[#E8F1E5]
                    hover:bg-[#DCEAD7]
                    text-[#286344]
                    border border-[#DCE8E5]
                    font-semibold
                    text-sm
                    px-4
                    py-2.5
                    rounded-lg
                    shadow-sm
                  "
                >
                  Edit Plant
                </button>

              </div>

              <p className="
                text-[#667568]
                mt-3
                text-sm md:text-base
                text-center
              ">
                Bring Nature Home – Explore Our Beautiful Plants
              </p>

            </div>

          </div>

          {/* PRODUCT FORM */}
          {showForm && (
            <div className="w-full mt-6">
              <ProductForm
                type="plant"
                addProduct={addProduct}
                setShowForm={setShowForm}
              />
            </div>
          )}

          {/* PRODUCT SECTION */}
          <section className="
            w-full
            max-w-[1150px]
            mx-auto
            mt-4
            sm:mt-7
            min-w-0
          ">

            {/* SECTION HEADING */}
            <div className="
              text-center
              mb-3
              sm:mb-7
            ">

              <p className="
                text-[7px]
                min-[380px]:text-[8px]
                sm:text-sm
                font-semibold
                tracking-[1px]
                sm:tracking-[3px]
                uppercase
                text-[#548B57]
                mb-1
                sm:mb-2
              ">
                Discover Nature
              </p>

              <h2 className="
                text-sm
                min-[380px]:text-base
                sm:text-2xl
                md:text-3xl
                font-bold
                text-[#244B35]
              ">
                Our Plants
              </h2>

              <p className="
                text-[7px]
                min-[380px]:text-[8px]
                sm:text-sm
                text-[#788579]
                mt-1
              ">
                Bring freshness and greenery into your home
              </p>

              <div className="
                w-8
                sm:w-20
                h-1
                bg-[#548B57]
                rounded-full
                mx-auto
                mt-2
                sm:mt-4
              "></div>

              <div className="
                w-full
                h-[1px]
                bg-[#DCE8D9]
                mt-2
                sm:mt-6
              "></div>

            </div>

            {/* PRODUCT GRID - 3 CARDS */}
            {productList.length === 0 ? (

              <p className="
                text-center
                text-[#667568]
                py-10
                sm:py-16
                text-xs
                sm:text-lg
              ">
                No plants available yet.
              </p>

            ) : (

              <div className="
                grid
                grid-cols-3
                gap-1
                min-[380px]:gap-1.5
                sm:gap-3
                lg:gap-6
                items-stretch
                w-full
                min-w-0
              ">

                {productList.map((plant) => (

                  <div
                    key={plant.id}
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
                      overflow-hidden
                      shadow-sm
                      sm:shadow-lg
                      hover:shadow-2xl
                      border border-[#E8EDE5]
                      flex flex-col
                      transition-all duration-300
                      sm:hover:-translate-y-2
                      group
                    "
                  >

                    {/* PRODUCT IMAGE */}
                    <div className="
                      relative
                      h-[90px]
                      min-[380px]:h-[100px]
                      sm:h-[210px]
                      lg:h-[265px]
                      shrink-0
                      overflow-hidden
                      bg-[#F1F4ED]
                    ">

                      <img
                        src={plant.image}
                        alt={plant.name}
                        loading="lazy"
                        className="
                          w-full
                          h-full
                          object-cover
                          transition-transform
                          duration-700
                          sm:group-hover:scale-110
                        "
                      />

                      <div className="
                        absolute
                        top-1
                        left-1
                        sm:top-3
                        sm:left-3
                      ">
                        <span className="
                          flex items-center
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
                          shadow-sm
                        ">
                          Plant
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
                      flex flex-col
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
                        {plant.name}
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
                        {plant.tipInfo ||
                          plant.description ||
                          "Bring freshness and natural beauty to your home with this beautiful plant."}
                      </p>

                      {/* PRICE AND VIEW */}
                      <div className="
                        border-t
                        border-[#E8EDE5]
                        mt-auto
                        pt-1
                        sm:pt-3
                      ">

                        <div className="
                          flex items-center
                          justify-between
                          gap-0.5
                        ">

                          {/* PRICE */}
                          <div className="min-w-0">

                            <p className="
                              text-[6px]
                              sm:text-xs
                              text-gray-400
                              font-medium
                            ">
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
                              ₹{plant.price}
                            </p>

                          </div>

                          {/* VIEW BUTTON */}
                          <Link
                            to="/payPage"
                            state={{ plant: plant }}
                            className="
                              shrink-0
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
                              shadow-sm
                              transition-all duration-300
                              hover:scale-105
                              active:scale-95
                              text-center
                            "
                          >
                            View
                          </Link>

                        </div>
                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </section>
        </main>
      </div>

      {/* SIDEBAR SCROLLBAR */}
      <style>
        {`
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
        `}
      </style>

    </div>
  );
}

export default ProductList;
