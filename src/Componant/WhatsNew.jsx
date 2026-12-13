
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { PRODUCT_API } from "../api.js";

function WhatsNew() {
  const navigate = useNavigate();

  const [toolList, setToolList] = useState([]);

  // Get Gardening Tools
  function getGardeningTools() {
    axios.get(`${PRODUCT_API}/product/filter`, {
      params: {
        product: "gardenTools",
        dcategory: "Gardening Tools"
      }
    })
      .then(response => {
        const data = response.data;

        if (Array.isArray(data)) {
          setToolList(data);
        } else if (Array.isArray(data?.data)) {
          setToolList(data.data);
        } else if (Array.isArray(data?.content)) {
          setToolList(data.content);
        } else {
          setToolList([]);
        }
      })
      .catch(error => {
        console.log("Error fetching Gardening Tools:", error);
        setToolList([]);
      });
  }

  useEffect(() => {
    getGardeningTools();
  }, []);

  // Product Click
  const handleProductClick = (item) => {
    navigate("/payPage", {
      state: {
        plant: item
      }
    });
  };

  // Duplicate items for continuous slider
  const sliderItems = toolList.length > 0
    ? [...toolList, ...toolList]
    : [];

  return (
    <div className="w-full max-w-full overflow-hidden bg-[#F8F7F1] pb-10 sm:pb-12">

      {/* TITLE SECTION */}
      <div className="w-full max-w-[1170px] mx-auto px-4 sm:px-5 pt-8 sm:pt-12 pb-5">

        <div className="text-center">

          <p className="text-xs sm:text-sm font-semibold tracking-[3px] sm:tracking-[4px] uppercase text-[#548B57] mb-2 sm:mb-3">
            Explore Your Garden
          </p>

          <h1
            style={{ color: "#244B35" }}
            className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-wide"
          >
            Gardening Tools
          </h1>

          <div className="w-16 sm:w-20 h-1 bg-[#548B57] rounded-full mx-auto mt-4"></div>

        </div>

      </div>

      {/* CIRCULAR PRODUCT SLIDER */}
      <div className="w-full max-w-[1170px] mx-auto overflow-hidden bg-[#F8F7F1] pt-2 pb-5">

        <style>
          {`
            @keyframes circleSlide {
              from {
                transform: translateX(0);
              }

              to {
                transform: translateX(-50%);
              }
            }

            .circle-slider-track {
              display: flex;
              width: max-content;
              animation: circleSlide 30s linear infinite;
              will-change: transform;
            }

            .circle-slider-track:hover {
              animation-play-state: paused;
            }

            .circle-slider-group {
              display: flex;
              flex-shrink: 0;
              gap: 0px;
            }

            @media (prefers-reduced-motion: reduce) {
              .circle-slider-track {
                animation: none;
              }
            }
          `}
        </style>

        {toolList.length > 0 ? (

          <div className="w-full overflow-hidden">

            <div className="circle-slider-track">

              {/* FIRST GROUP */}
              <div className="circle-slider-group">

                {sliderItems.map((item, index) => (

                  <div
                    key={`first-${item.id}-${index}`}
                    onClick={() => handleProductClick(item)}
                    className="
                      w-[112px]
                      min-[380px]:w-[125px]
                      sm:w-[165px]
                      shrink-0
                      flex flex-col items-center
                      gap-2 sm:gap-3
                      cursor-pointer
                      group
                    "
                  >

                    {/* CIRCULAR IMAGE */}
                    <div className="
                      w-[88px] h-[88px]
                      min-[380px]:w-[100px] min-[380px]:h-[100px]
                      sm:w-[130px] sm:h-[130px]
                      rounded-full
                      bg-white
                      overflow-hidden
                      shadow-md sm:shadow-lg
                      shadow-[#DCE8D9]
                      border border-[#E8EDE5]
                      transition duration-500
                      group-hover:scale-105
                    ">

                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="
                          w-full h-full
                          object-cover
                          rounded-full
                          transition-transform duration-500
                          group-hover:scale-110
                        "
                      />

                    </div>

                    {/* PRODUCT NAME */}
                    <div className="
                      w-full
                      px-1
                      text-center
                      text-[10px]
                      min-[380px]:text-xs
                      sm:text-sm
                      font-bold
                      text-[#263D30]
                      leading-tight
                      line-clamp-2
                      group-hover:text-[#286344]
                      transition-colors
                    ">
                      {item.name}
                    </div>

                  </div>

                ))}

              </div>

              {/* SECOND GROUP FOR INFINITE SLIDER */}
              <div className="circle-slider-group">

                {sliderItems.map((item, index) => (

                  <div
                    key={`second-${item.id}-${index}`}
                    onClick={() => handleProductClick(item)}
                    className="
                      w-[112px]
                      min-[380px]:w-[125px]
                      sm:w-[165px]
                      shrink-0
                      flex flex-col items-center
                      gap-2 sm:gap-3
                      cursor-pointer
                      group
                    "
                  >

                    {/* CIRCULAR IMAGE */}
                    <div className="
                      w-[88px] h-[88px]
                      min-[380px]:w-[100px] min-[380px]:h-[100px]
                      sm:w-[130px] sm:h-[130px]
                      rounded-full
                      bg-white
                      overflow-hidden
                      shadow-md sm:shadow-lg
                      shadow-[#DCE8D9]
                      border border-[#E8EDE5]
                      transition duration-500
                      group-hover:scale-105
                    ">

                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="
                          w-full h-full
                          object-cover
                          rounded-full
                          transition-transform duration-500
                          group-hover:scale-110
                        "
                      />

                    </div>

                    {/* PRODUCT NAME */}
                    <div className="
                      w-full
                      px-1
                      text-center
                      text-[10px]
                      min-[380px]:text-xs
                      sm:text-sm
                      font-bold
                      text-[#263D30]
                      leading-tight
                      line-clamp-2
                      group-hover:text-[#286344]
                      transition-colors
                    ">
                      {item.name}
                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        ) : (

          <div className="text-center py-10 text-[#788579]">
            No Gardening Tools products found.
          </div>

        )}

      </div>

      {/* VIEW ALL */}
      <div className="w-full max-w-[1170px] mx-auto pt-2 sm:pt-3 px-3">

        <div className="text-center">

          <button
            onClick={() => navigate("/subcategory", {
              state: {
                category: "Gardening Tools",
                product: "gardenTools",
                dcategory: "Gardening Tools"
              }
            })}
            style={{ color: "#286344" }}
            className="text-base sm:text-xl font-bold hover:underline"
          >
            View All
          </button>

        </div>

      </div>

    </div>
  );
}

export default WhatsNew;
