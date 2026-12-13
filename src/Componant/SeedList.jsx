
import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductForm from "./ProductForm.jsx";
import LeftBar from "./LeftBar.jsx";
import axios from "axios";
import { PRODUCT_API } from "../api.js";

function SeedList() {

  const location = useLocation();

  const [showForm, setShowForm] = useState(
    location.state?.openForm || false
  );

  const [seedList, setSeedList] = useState([]);

  useEffect(() => {
    axios.get(`${PRODUCT_API}/product/seed/all`)
      .then((response) => {
        setSeedList(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  function addSeed(newSeed) {
    setSeedList((prevList) => [...prevList, newSeed]);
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

        {/* RIGHT CONTENT */}
        <main className="flex-1 min-w-0 flex flex-col items-center">

          {/* HEADER */}
          <div className="w-full flex flex-col items-center pt-10 px-2">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#548B57] mb-2 text-center">
              Grow Your Own Garden
            </p>

            <h1 className="text-2xl md:text-3xl font-bold text-[#244B35] text-center">
              Welcome to Gouri Shankar Nursery
            </h1>

            <p className="text-[#788579] mt-3 text-center">
              Start your gardening journey with quality seeds
            </p>

            {/* ADD AND EDIT BUTTONS */}
            <div className="w-full flex justify-between items-center mt-5 gap-2 flex-wrap">

              <button
                onClick={() => setShowForm(true)}
                className="bg-[#286344] hover:bg-[#1F4D35] text-white font-semibold py-2 px-5 rounded-lg shadow-md transition-all duration-300"
              >
                Add Seed
              </button>

              <button
                className="bg-[#E8F1E5] hover:bg-[#DCEAD7] text-[#286344] border border-[#DCE8D9] font-semibold py-2 px-5 rounded-lg transition-all duration-300"
              >
                Edit Seed
              </button>

            </div>

          </div>

          {/* PRODUCT FORM */}
          {showForm && (
            <div className="w-full mt-6">
              <ProductForm
                type="seed"
                addProduct={addSeed}
                setShowForm={setShowForm}
              />
            </div>
          )}

          {/* PRODUCT SECTION */}
          <div className="w-full max-w-[1150px] mt-10 mb-8">

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3">

              <div>
                <p className="text-sm font-semibold uppercase tracking-[3px] text-[#548B57] mb-2">
                  Discover Quality Seeds
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-[#244B35]">
                  Our Seeds
                </h2>

                <p className="text-[#788579] mt-2">
                  Choose the perfect seeds to grow your dream garden
                </p>
              </div>

              <span className="text-sm font-medium text-[#286344] bg-[#E8F1E5] px-4 py-2 rounded-full w-fit">
                Fresh Seed Collection
              </span>

            </div>

            <div className="h-[1px] bg-[#DCE8D9] mt-5"></div>

          </div>

          {/* PRODUCT CARDS - 3 COLUMNS ON ALL SCREENS */}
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

            {seedList.map((seed) => (

              <div
                key={seed.id}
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

                {/* IMAGE */}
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
                    src={seed.image}
                    alt={seed.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <span className="
                    absolute
                    top-1
                    left-1
                    sm:top-3
                    sm:left-3
                    bg-[#286344]
                    text-white
                    text-[6px]
                    min-[380px]:text-[7px]
                    sm:text-xs
                    font-semibold
                    px-1
                    sm:px-3
                    py-0.5
                    sm:py-1
                    rounded-full
                  ">
                    Seeds
                  </span>

                </div>

                {/* DETAILS */}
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
                    font-semibold
                    text-gray-800
                    line-clamp-2
                    leading-tight
                    break-words
                  ">
                    {seed.name}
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
                    {seed.tipInfo || seed.description || "Quality seeds for your beautiful garden."}
                  </p>

                  {/* PRICE AND VIEW BUTTON */}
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
                      ₹{seed.price}
                    </p>

                    <Link
                      to="/payPage"
                      state={{ plant: seed }}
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
                      "
                    >
                      View
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* EMPTY MESSAGE */}
          {seedList.length === 0 && (
            <p className="text-gray-500 text-center mt-10">
              No seeds available yet.
            </p>
          )}

        </main>

      </div>

      {/* SCROLLBAR STYLE */}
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

export default SeedList;
