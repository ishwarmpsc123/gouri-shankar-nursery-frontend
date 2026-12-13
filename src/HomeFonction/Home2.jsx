
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import { PRODUCT_API } from "../api.js";

function Home2() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [plantList, setPlantList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCards, setVisibleCards] = useState(3.5);

  // Responsive Cards
  useEffect(() => {
    function updateVisibleCards() {
      const width = window.innerWidth;

      if (width < 640) {
        setVisibleCards(3);
      } else if (width < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3.5);
      }
    }

    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);

    return () => {
      window.removeEventListener("resize", updateVisibleCards);
    };
  }, []);

  // Get Air Purifying Plants From Backend
  async function getAirPurifyingPlants() {
    try {
      setLoading(true);

      const response = await axios.get(`${PRODUCT_API}/product/filter`, {
        params: {
          product: "plant",
          dcategory: "Air Purifying Plants"
        }
      });

      const data = response.data;

      if (Array.isArray(data)) {
        setPlantList(data);
      } else if (Array.isArray(data?.data)) {
        setPlantList(data.data);
      } else if (Array.isArray(data?.content)) {
        setPlantList(data.content);
      } else {
        console.error("Unexpected API response:", data);
        setPlantList([]);
      }

      setCurrentIndex(0);
    } catch (error) {
      console.error("Error fetching Air Purifying Plants:", error);
      setPlantList([]);
    } finally {
      setLoading(false);
    }
  }

  // Load Plants
  useEffect(() => {
    getAirPurifyingPlants();
  }, []);

  // Maximum Slide Index
  const maxIndex = Math.max(0, plantList.length - visibleCards);

  // Adjust Index When Screen Size Changes
  useEffect(() => {
    setCurrentIndex((previousIndex) =>
      Math.min(previousIndex, maxIndex)
    );
  }, [maxIndex]);

  // Next Slide
  const nextSlide = () => {
    setCurrentIndex((previousIndex) =>
      Math.min(previousIndex + 1, maxIndex)
    );
  };

  // Previous Slide
  const prevSlide = () => {
    setCurrentIndex((previousIndex) =>
      Math.max(previousIndex - 1, 0)
    );
  };

  // Slider Width
  const trackWidth =
    plantList.length > 0
      ? `${(plantList.length * 100) / visibleCards}%`
      : "100%";

  // Slider Movement
  const slidePosition =
    plantList.length > 0
      ? (currentIndex * 100) / plantList.length
      : 0;

  return (
    <div className="
      w-full min-w-0
      bg-[#F8F7F1]
      overflow-x-clip
      py-2 sm:py-4
    ">

      {/* TITLE SECTION */}
      <div className="
        w-full max-w-[1170px]
        mx-auto
        px-4 sm:px-6 md:px-8
        pt-7 sm:pt-8 md:pt-0
        pb-6 sm:pb-8
      ">
        <div className="text-center">

          <p className="
            text-[10px]
            min-[380px]:text-xs
            sm:text-sm
            font-semibold
            tracking-[2px]
            sm:tracking-[4px]
            uppercase
            text-[#548B57]
            mb-2 sm:mb-3
          ">
            Bring Nature Home
          </p>

          <h1
            style={{ color: "#244B35" }}
            className="
              text-2xl
              min-[380px]:text-3xl
              sm:text-4xl
              md:text-5xl
              font-bold
              tracking-wide
              leading-tight
            "
          >
            The Premium XL Plants
          </h1>

          <div className="
            w-16 sm:w-20
            h-1
            bg-[#548B57]
            rounded-full
            mx-auto
            mt-4 sm:mt-5
          "></div>

        </div>
      </div>

      {/* PRODUCT SLIDER */}
      <div className="
        w-full max-w-[1170px]
        mx-auto
        relative
        px-8 sm:px-10 lg:px-0
      ">

        {/* SLIDER VIEWPORT */}
        <div className="w-full overflow-hidden">

          {/* SLIDER TRACK */}
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              width: trackWidth,
              transform: `translateX(-${slidePosition}%)`
            }}
          >

            {/* LOADING */}
            {loading ? (

              <div className="
                w-full shrink-0
                py-16 sm:py-20
                text-center
                text-[#286344]
                font-semibold
              ">
                Loading plants...
              </div>

            ) : plantList.length > 0 ? (

              /* PRODUCT CARDS */
              plantList.map((plant) => (

                <div
                  key={plant.id}
                  className="shrink-0 min-w-0 p-1 sm:p-2 flex"
                  style={{
                    flex: `0 0 ${100 / plantList.length}%`
                  }}
                >

                  {/* PRODUCT CARD */}
                  <div className="
                    w-full h-full
                    sm:h-[420px]
                    lg:h-[470px]
                    bg-white
                    rounded-xl sm:rounded-2xl
                    overflow-hidden
                    shadow-md sm:shadow-lg
                    hover:shadow-2xl
                    border border-[#E8EDE5]
                    flex flex-col
                    transition-all duration-300
                    group
                  ">

                    {/* PRODUCT IMAGE */}
                    <div className="
                      relative
                      h-[125px]
                      min-[380px]:h-[135px]
                      sm:h-[210px]
                      lg:h-[265px]
                      shrink-0
                      overflow-hidden
                      bg-[#F1F4ED]
                    ">

                      <img
                        src={plant.image}
                        alt={plant.name || "Plant"}
                        loading="lazy"
                        className="
                          w-full h-full
                          object-cover
                          transition-transform duration-700
                          group-hover:scale-110
                        "
                      />

                      {/* CATEGORY BADGE */}
                      <div className="
                        absolute top-1 left-1
                        sm:top-3 sm:left-3
                      ">
                        <span className="
                          flex items-center gap-0.5 sm:gap-1
                          bg-[#E8F1E5]
                          text-[#286344]
                          text-[7px]
                          min-[380px]:text-[8px]
                          sm:text-xs
                          font-semibold
                          px-1
                          min-[380px]:px-1.5
                          sm:px-3
                          py-1
                          sm:py-1.5
                          rounded-full
                          shadow-md
                        ">
                          <Leaf
                            size={9}
                            className="sm:w-[13px] sm:h-[13px]"
                          />
                          Air Purifying
                        </span>
                      </div>

                    </div>

                    {/* PRODUCT DETAILS */}
                    <div className="
                      p-2
                      min-[380px]:p-2.5
                      sm:p-4
                      lg:p-5
                      flex flex-col
                      flex-1
                      min-w-0
                    ">

                      {/* PRODUCT NAME */}
                      <h2 className="
                        text-[11px]
                        min-[380px]:text-xs
                        sm:text-base
                        lg:text-lg
                        font-bold
                        text-[#263D30]
                        leading-snug
                        line-clamp-2
                        break-words
                        min-h-[26px]
                        sm:min-h-0
                      ">
                        {plant.name}
                      </h2>

                      {/* DESCRIPTION */}
                      <p className="
                        text-[9px]
                        min-[380px]:text-[10px]
                        sm:text-xs
                        lg:text-sm
                        text-gray-500
                        mt-1
                        sm:mt-2
                        leading-snug
                        sm:leading-6
                        line-clamp-2
                        sm:line-clamp-3
                        break-words
                      ">
                        {plant.tipInfo ||
                          plant.description ||
                          "Bring freshness and natural beauty to your home with this beautiful plant."}
                      </p>

                      {/* PRICE AND VIEW BUTTON */}
                      <div className="
                        border-t border-[#E8EDE5]
                        mt-2
                        sm:mt-auto
                        pt-2
                        sm:pt-3
                        lg:pt-4
                      ">

                        <div className="
                          flex items-center
                          justify-between
                          gap-1
                        ">

                          {/* PRICE */}
                          <div className="min-w-0">

                            <p className="
                              text-[8px]
                              sm:text-xs
                              text-gray-400
                              font-medium
                            ">
                              Price
                            </p>

                            <p className="
                              text-[13px]
                              min-[380px]:text-sm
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
                              flex items-center
                              justify-center
                              shrink-0
                              bg-[#286344]
                              hover:bg-[#1F4D35]
                              text-white
                              px-1.5
                              min-[380px]:px-2
                              sm:px-4
                              lg:px-5
                              py-1.5
                              sm:py-2.5
                              rounded-md sm:rounded-lg
                              text-[9px]
                              min-[380px]:text-[10px]
                              sm:text-sm
                              font-semibold
                              shadow-md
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

                </div>
              ))

            ) : (

              <div className="
                w-full shrink-0
                py-16
                text-center
                text-gray-500
                text-sm sm:text-base
              ">
                No Air Purifying Plants available.
              </div>

            )}

          </div>
        </div>

        {/* PREVIOUS ARROW */}
        <button
          type="button"
          onClick={prevSlide}
          disabled={currentIndex === 0 || loading}
          aria-label="Previous products"
          className="
            absolute
            left-0 sm:left-1 lg:-left-12
            top-1/2
            -translate-y-1/2
            z-10
            bg-[#286344]
            text-white
            p-1.5 sm:p-3
            rounded-full
            shadow-lg
            hover:bg-[#1F4D35]
            disabled:opacity-40
            disabled:cursor-not-allowed
            transition
          "
        >
          <ChevronLeft size={19} className="sm:w-7 sm:h-7" />
        </button>

        {/* NEXT SLIDE */}
        <button
          type="button"
          onClick={nextSlide}
          disabled={currentIndex >= maxIndex || loading}
          aria-label="Next products"
          className="
            absolute
            right-0 sm:right-1 lg:-right-12
            top-1/2
            -translate-y-1/2
            z-10
            bg-[#286344]
            text-white
            p-1.5 sm:p-3
            rounded-full
            shadow-lg
            hover:bg-[#1F4D35]
            disabled:opacity-40
            disabled:cursor-not-allowed
            transition
          "
        >
          <ChevronRight size={19} className="sm:w-7 sm:h-7" />
        </button>

        {/* VIEW ALL */}
        <div className="text-center mt-5 sm:mt-6">
          <Link
            to="/plants"
            style={{ color: "#286344" }}
            className="
              text-base sm:text-lg md:text-xl
              font-bold
              hover:underline
              transition
            "
          >
            View All
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Home2;
