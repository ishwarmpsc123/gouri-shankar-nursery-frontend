
import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductForm from "./ProductForm.jsx";
import LeftBar from "./LeftBar.jsx";
import axios from "axios";
import { PRODUCT_API } from "../api.js";

function PotList() {

  const location = useLocation();

  const [showForm, setShowForm] = useState(
    location.state?.openForm || false
  );

  const [potList, setPotList] = useState([]);

  useEffect(() => {
    axios.get(`${PRODUCT_API}/product/pot/all`)
      .then((response) => {
        const data = response.data;

        if (Array.isArray(data)) {
          setPotList(data);
        } else if (Array.isArray(data?.data)) {
          setPotList(data.data);
        } else if (Array.isArray(data?.content)) {
          setPotList(data.content);
        } else {
          setPotList([]);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  function addPot(newPot) {
    setPotList((prevList) => [...prevList, newPot]);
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

        {/* RIGHT CONTENT */}
        <main className="
          flex-1
          min-w-0
          flex
          flex-col
          items-center
        ">

          {/* HEADER */}
          <div className="w-full flex flex-col items-center pt-20 px-2">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#548B57] mb-2 text-center">
              Explore Our Collection
            </p>

            <h1 className="text-2xl md:text-3xl font-bold text-[#244B35] text-center">
              Our Pots & Planters
            </h1>

            <p className="text-[#788579] mt-3 text-center">
              Stylish planters for every corner of your home and garden
            </p>

          </div>

          {/* PRODUCT FORM */}
          {showForm && (
            <div className="w-full mt-6">
              <ProductForm
                type="pot"
                addProduct={addPot}
                setShowForm={setShowForm}
              />
            </div>
          )}

          {/* PRODUCT SECTION */}
          <div className="w-full max-w-[1150px] mt-1 mb-8">

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3">

              <div>
                {/* Existing empty space preserved */}
              </div>

              <span className="
                text-[8px]
                min-[380px]:text-[9px]
                sm:text-sm
                font-medium
                text-[#286344]
                bg-[#E8F1E5]
                px-2
                sm:px-4
                py-2
                rounded-full
                w-fit
              ">
                Beautiful Planter Collection
              </span>

            </div>

            <div className="h-[1px] bg-[#DCE8D9] mt-5"></div>

          </div>

          {/* PRODUCT CARDS - ALWAYS 3 PER ROW */}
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

            {potList.map((pot) => (

              <div
                key={pot.id}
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
                    src={pot.image}
                    alt={pot.name}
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
                    Planter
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
                    font-bold
                    text-gray-800
                    line-clamp-2
                    leading-tight
                    break-words
                  ">
                    {pot.name}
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
                    {pot.tipInfo ||
                      pot.description ||
                      "Beautiful pots for your plants and garden."}
                  </p>

                  {/* PRICE AND VIEW BUTTON */}
                  <div className="
                    flex
                    items-center
                    justify-between
                    gap-0.5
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
                      truncate
                      min-w-0
                    ">
                      ₹{pot.price}
                    </p>

                    <Link
                      to="/payPage"
                      state={{ plant: pot }}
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
                        transition-all
                        duration-300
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

            ))}

          </div>

          {/* EMPTY MESSAGE */}
          {potList.length === 0 && (
            <p className="text-gray-500 text-center mt-10 text-xs sm:text-base">
              No pots available yet.
            </p>
          )}

        </main>

      </div>

      {/* SIDEBAR SCROLLBAR STYLE */}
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

export default PotList;
