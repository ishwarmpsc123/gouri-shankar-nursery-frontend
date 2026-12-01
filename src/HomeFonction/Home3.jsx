
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import { PRODUCT_API } from "../api.js";

import moti1 from "../assets/motif1.webp";
import nanne from "../assets/div2.avif";
import diya from "../assets/diya.avif";

function Home3() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [plantList, setPlantList] = useState([]);

  // Get Flower Bulbs From Backend
  function getFlowerBulbs() {
    axios.get(`${PRODUCT_API}/product/filter`, {
      params: {
        product: "plant",
        dcategory: "Flower Bulbs"
      }
    })
      .then((response) => {
        setPlantList(response.data);
        setCurrentIndex(0);
      })
      .catch((error) => {
        console.log("Error fetching Flower Bulbs:", error);
      });
  }

  // Load Flower Bulbs
  useEffect(() => {
    getFlowerBulbs();
  }, []);

  // Maximum Slide Index
  const maxIndex = Math.max(0, plantList.length - 3.5);

  // Next Slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      Math.min(prevIndex + 1, maxIndex)
    );
  };

  // Previous Slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      Math.max(prevIndex - 1, 0)
    );
  };

  return (
    <div className="bg-[#F8F7F1]">

      {/* Title Section - Same as Home2 */}
      <div className="w-[1170px] h-[180px] bg-[#F8F7F1] mx-auto">

        <div className="flex items-center justify-between px-5">

          {/* Left Image */}
          <div className="w-[150px] h-[130px] -ml-9">
            <img
              src={moti1}
              alt="Motif"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Center Title */}
          <h1
            style={{ color: "#244B35" }}
            className="text-5xl font-bold text-center whitespace-nowrap mt-12"
          >
            Beginner Friendly
          </h1>

          {/* Right Image */}
          <div className="w-[150px] h-[130px] -mr-9">
            <img
              src={moti1}
              alt="Motif"
              className="w-full h-full object-contain"
            />
          </div>

        </div>
      </div>

      {/* Banner Image Section */}
      <div className="w-[400px] h-[100px] mx-auto -mt-22">
        <img
          src={nanne}
          alt="Nursery Banner"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Product Slider */}
      <div className="w-[1170px] mx-auto mt-6 relative">

        <div className="overflow-hidden">

          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / 3.5)}%)`
            }}
          >

            {plantList.map((plant) => (

              <div
                key={plant.id}
                className="w-[28.5714%] shrink-0 p-3"
              >

                {/* Professional Product Card */}
                <div
                  className="
                    h-[470px]
                    bg-white
                    rounded-2xl
                    overflow-hidden
                    shadow-lg
                    hover:shadow-2xl
                    border border-[#E8EDE5]
                    flex flex-col
                    transition-all duration-300
                    hover:-translate-y-2
                    group
                  "
                >

                  {/* Product Image */}
                  <div className="relative h-[265px] overflow-hidden bg-[#F1F4ED]">

                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="
                        w-full h-full
                        object-cover
                        transition-transform duration-700
                        group-hover:scale-110
                      "
                    />

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">

                      <span className="flex items-center gap-1 bg-[#E8F1E5] text-[#286344] text-xs font-semibold px-3 py-1.5 rounded-full shadow-md">
                        <Leaf size={13} />
                        Flower Bulbs
                      </span>

                    </div>

                  </div>

                  {/* Product Details */}
                  <div className="p-5 flex flex-col flex-1">

                    {/* Product Name */}
                    <h2 className="text-lg font-bold text-[#263D30] line-clamp-1">
                      {plant.name}
                    </h2>

                    {/* Description */}
                    <p className="text-sm text-gray-500 mt-2 leading-6 line-clamp-3">
                      {plant.tipInfo || plant.description || "Bring freshness and natural beauty to your home with this beautiful plant."}
                    </p>

                    {/* Divider */}
                    <div className="border-t border-[#E8EDE5] mt-auto pt-4">

                      <div className="flex items-center justify-between">

                        {/* Price */}
                        <div>
                          <p className="text-xs text-gray-400 font-medium">
                            Price
                          </p>

                          <p className="text-2xl font-bold text-[#286344]">
                            ₹{plant.price}
                          </p>
                        </div>

                        {/* Buy Now */}
                        <Link
                          to="/payPage"
                          state={{ plant: plant }}
                          className="
                            bg-[#286344]
                            hover:bg-[#1F4D35]
                            text-white
                            px-4 py-2.5
                            rounded-lg
                            text-sm
                            font-semibold
                            shadow-md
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

              </div>

            ))}

          </div>
        </div>

        {/* Previous Arrow */}
        <button
          onClick={prevSlide}
          disabled={currentIndex === 0}
          className="
            absolute -left-12 top-1/2 -translate-y-1/2
            bg-[#286344] text-white
            p-3 rounded-full
            shadow-lg
            hover:bg-[#1F4D35]
            disabled:opacity-40
            transition
          "
        >
          <ChevronLeft size={28} />
        </button>

        {/* Next Arrow */}
        <button
          onClick={nextSlide}
          disabled={currentIndex >= maxIndex}
          className="
            absolute -right-12 top-1/2 -translate-y-1/2
            bg-[#286344] text-white
            p-3 rounded-full
            shadow-lg
            hover:bg-[#1F4D35]
            disabled:opacity-40
            transition
          "
        >
          <ChevronRight size={28} />
        </button>

        {/* View All */}
        <div className="text-center mt-5">

          <Link
            to="/subcategory"
            state={{
              category: "Bulbs",
              product: "plant",
              dcategory: "Flower Bulbs"
            }}
            style={{ color: "#286344" }}
            className="text-xl font-bold hover:underline"
          >
            View All
          </Link>

        </div>

        {/* Bottom Image */}
        <img
          src={diya}
          alt="Flower Bulbs"
          className="w-full h-full object-cover rounded-full pt-10"
        />

      </div>

    </div>
  );
}

export default Home3;
