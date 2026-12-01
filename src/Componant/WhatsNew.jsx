
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import moti1 from "../assets/motif1.webp";
import nanne from "../assets/div2.avif";
import diya from "../assets/diya.avif";

function WhatsNew() {

  const navigate = useNavigate();

  const [toolList, setToolList] = useState([]);

  function getGardeningTools() {

    axios.get("http://localhost:8062/product/filter", {
      params: {
        product: "gardenTools",
        dcategory: "Gardening Tools"
      }
    })
      .then(response => {
        setToolList(response.data);
      })
      .catch(error => {
        console.log("Error fetching Gardening Tools:", error);
      });
  }

  useEffect(() => {
    getGardeningTools();
  }, []);

  // Product click करून PayNow मध्ये जाणे
  const handleProductClick = (item) => {
    navigate("/payPage", {
      state: {
        plant: item
      }
    });
  };

  // Slider मध्ये repeat करण्यासाठी पुरेसे items
  const sliderItems = toolList.length > 0
    ? [...toolList, ...toolList, ...toolList, ...toolList]
    : [];

  return (

    <div className="w-full max-w-full overflow-hidden bg-[#F8F7F1]">

      {/* Title Section */}

      <div className="w-full max-w-[1170px] h-[180px] bg-[#F8F7F1] mx-auto">

        <div className="flex items-center justify-between px-2 sm:px-5">

          <div className="w-[80px] sm:w-[150px] h-[130px] -ml-3 sm:-ml-9 shrink-0">

            <img
              src={moti1}
              alt="Motif"
              className="w-full h-full object-contain"
            />

          </div>

          <h1
            style={{ color: "#244B35" }}
            className="text-2xl sm:text-4xl md:text-5xl font-bold text-center mt-12"
          >
            Gardening Tools
          </h1>

          <div className="w-[80px] sm:w-[150px] h-[130px] -mr-3 sm:-mr-9 shrink-0">

            <img
              src={moti1}
              alt="Motif"
              className="w-full h-full object-contain"
            />

          </div>

        </div>

      </div>


      {/* Nursery Banner */}

      <div className="w-full max-w-[400px] h-[100px] mx-auto -mt-20">

        <img
          src={nanne}
          alt="Nursery Banner"
          className="w-full h-full object-contain"
        />

      </div>


      {/* Gardening Tools Continuous Circle Slider */}

      <div className="w-full max-w-[1170px] mx-auto mt-2 overflow-hidden bg-[#F8F7F1] py-5">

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
          `}
        </style>

        {toolList.length > 0 ? (

          <div className="w-full overflow-hidden">

            <div className="circle-slider-track">

              {/* First Group */}

              <div className="circle-slider-group">

                {sliderItems.slice(0, toolList.length * 2).map((item, index) => (

                  <div
                    key={`first-${item.id}-${index}`}
                    onClick={() => handleProductClick(item)}
                    className="w-[165px] shrink-0 flex flex-col items-center gap-3 cursor-pointer"
                  >

                    {/* Product Image */}

                    <div className="w-[130px] h-[130px] rounded-full bg-white overflow-hidden shadow-lg shadow-[#DCE8D9] border border-[#E8EDE5] transition duration-500 hover:scale-105">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-full"
                      />

                    </div>

                    {/* Product Name */}

                    <div className="w-[130px] text-center text-sm font-bold text-[#263D30] hover:text-[#286344]">

                      {item.name}

                    </div>

                  </div>

                ))}

              </div>


              {/* Second Identical Group */}

              <div className="circle-slider-group">

                {sliderItems.slice(0, toolList.length * 2).map((item, index) => (

                  <div
                    key={`second-${item.id}-${index}`}
                    onClick={() => handleProductClick(item)}
                    className="w-[165px] shrink-0 flex flex-col items-center gap-3 cursor-pointer"
                  >

                    {/* Product Image */}

                    <div className="w-[130px] h-[130px] rounded-full bg-white overflow-hidden shadow-lg shadow-[#DCE8D9] border border-[#E8EDE5] transition duration-500 hover:scale-105">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-full"
                      />

                    </div>

                    {/* Product Name */}

                    <div className="w-[130px] text-center text-sm font-bold text-[#263D30] hover:text-[#286344]">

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


      {/* Product Section */}

      <div className="w-full max-w-[1170px] mx-auto pt-10 px-3">

        <div className="flex">

          {/* Product Cards इथे add कर */}

        </div>

        <div className="text-center -mt-5">

          <button
            style={{ color: "#286344" }}
            className="text-xl font-bold hover:underline"
          >
            View All
          </button>

        </div>

        <img
          src={diya}
          alt="Gardening Tools"
          className="w-full h-auto object-cover mt-7"
        />

      </div>

    </div>

  );
}

export default WhatsNew;
