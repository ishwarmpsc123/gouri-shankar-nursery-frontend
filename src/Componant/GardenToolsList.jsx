
import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductForm from "./ProductForm.jsx";
import LeftBar from "./LeftBar.jsx";
import axios from "axios";
import { PRODUCT_API } from "../api.js";

function GardenToolsList() {

  const location = useLocation();

  const [showForm, setShowForm] = useState(
    location.state?.openForm || false
  );

  const [gardenToolsList, setGardenToolsList] = useState([]);

  useEffect(() => {
    axios.get(`${PRODUCT_API}/product/gardenTools/all`)
      .then((response) => {
        setGardenToolsList(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  function addGardenTool(newGardenTool) {
    setGardenToolsList((prevList) => [...prevList, newGardenTool]);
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

        {/* RIGHT MAIN CONTENT */}
        <main className="flex-1 min-w-0 flex flex-col items-center">

          {/* HEADER */}
          <div className="w-full max-w-[1150px] pt-12 px-2">

            <div className="flex items-center justify-center gap-2 sm:gap-4">

              <h1 className="
                flex-1
                text-center
                text-lg sm:text-2xl md:text-3xl
                font-bold
                text-[#244B35]
                tracking-wide
                leading-tight
              ">
                Welcome to Gouri Shankar Nursery
              </h1>

            </div>

            <p className="text-[#667568] mt-3 text-sm md:text-base text-center">
              Everything you need to care for your beautiful garden
            </p>

          </div>

          {/* GARDEN TOOL FORM */}
          {showForm && (
            <div className="w-full mt-6">
              <ProductForm
                type="gardenTools"
                addProduct={addGardenTool}
                setShowForm={setShowForm}
              />
            </div>
          )}

          {/* GARDEN TOOLS SECTION */}
          <section className="w-full max-w-[1150px] mx-auto mt-1">

            {/* SECTION HEADING */}
            <div className="text-center mb-7">

              <p className="text-sm font-semibold tracking-[3px] uppercase text-[#548B57] mb-2">
                Explore Gardening Essentials
              </p>

              <h2 className="text-2xl md:text-3xl font-bold text-[#244B35]">
                Our Garden Tools
              </h2>

              <p className="text-sm text-[#788579] mt-2">
                Choose the right tools for your gardening needs
              </p>

              <div className="w-20 h-1 bg-[#548B57] rounded-full mx-auto mt-4"></div>

              <div className="w-full h-[1px] bg-[#DCE8D9] mt-6"></div>

            </div>

            {/* PRODUCT CARDS GRID */}
            {gardenToolsList.length === 0 ? (

              <p className="text-center text-[#667568] py-16 text-lg">
                No garden tools available yet.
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

                {gardenToolsList.map((tool) => (

                  <div
                    key={tool.id}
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
                        src={tool.image}
                        alt={tool.name}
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
                          Garden Tool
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
                        {tool.name}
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
                        {tool.tipInfo ||
                          tool.description ||
                          "Everything you need to care for your beautiful garden."}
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
                            ₹{tool.price}
                          </p>

                        </div>

                        <Link
                          to="/payPage"
                          state={{ plant: tool }}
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

            )}

          </section>

        </main>

      </div>

      {/* SIDEBAR SCROLLBAR STYLING */}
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

export default GardenToolsList;
