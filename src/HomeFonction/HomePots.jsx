
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import { PRODUCT_API } from "../api.js";

function HomePots() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [potList, setPotList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Responsive cards
  const [visibleCards, setVisibleCards] = useState(() => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 640) return 3;
      if (window.innerWidth < 1024) return 2;
    }
    return 3.5;
  });

  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(3);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3.5);
      }
    };

    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);

    return () => {
      window.removeEventListener("resize", updateVisibleCards);
    };
  }, []);

  // Get Pots From Backend
  async function getPots() {
    try {
      setLoading(true);

      const response = await axios.get(
        `${PRODUCT_API}/product/pot/all`
      );

      const data = response.data;

      if (Array.isArray(data)) {
        setPotList(data);
      } else if (Array.isArray(data?.data)) {
        setPotList(data.data);
      } else if (Array.isArray(data?.content)) {
        setPotList(data.content);
      } else {
        console.error("Unexpected API response:", data);
        setPotList([]);
      }

      setCurrentIndex(0);

    } catch (error) {
      console.error("Error fetching Pots:", error);
      setPotList([]);
    } finally {
      setLoading(false);
    }
  }

  // Load Pots
  useEffect(() => {
    getPots();
  }, []);

  // Reset slider when screen size changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [visibleCards]);

  // Slider Calculation
  const maxIndex = Math.max(0, potList.length - visibleCards);

  const trackWidth =
    potList.length > 0
      ? `${(potList.length * 100) / visibleCards}%`
      : "100%";

  const slidePosition =
    potList.length > 0
      ? (currentIndex * 100) / potList.length
      : 0;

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
    <div className="bg-[#F8F7F1] pb-10 sm:pb-12 overflow-hidden">

      {/* TITLE SECTION */}
<div className="w-full max-w-[1170px] mx-auto px-4 sm:px-5 pt-7 sm:pt-8 md:pt-0 pb-5 sm:pb-8">
        <div className="text-center">

          <p className="text-xs sm:text-sm font-semibold tracking-[3px] sm:tracking-[4px] uppercase text-[#548B57] mb-2 sm:mb-3">
            Bring Beauty Home
          </p>

          <h1
            style={{ color: "#244B35" }}
            className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-wide"
          >
            The Premium XL Pots
          </h1>

          <div className="w-16 sm:w-20 h-1 bg-[#548B57] rounded-full mx-auto mt-4 sm:mt-5"></div>

        </div>

      </div>

      {/* PRODUCT SLIDER */}
      <div className="w-full max-w-[1170px] mx-auto relative px-2 sm:px-3">

        {loading ? (

          <div className="w-full py-16 text-center text-[#286344]">
            Loading pots...
          </div>

        ) : potList.length > 0 ? (

          <>
            {/* SLIDER VIEWPORT */}
            <div className="overflow-hidden">

              <div
                className="flex items-stretch transition-transform duration-500 ease-in-out"
                style={{
                  width: trackWidth,
                  transform: `translateX(-${slidePosition}%)`,
                }}
              >

                {potList.map((pot) => (

                  <div
                    key={pot.id}
                    className="shrink-0 min-w-0 p-1 sm:p-2 lg:p-3 flex"
                    style={{
                      flex: `0 0 ${100 / potList.length}%`,
                    }}
                  >

                    {/* PRODUCT CARD */}
                    <div
                      className="
                        w-full h-[290px]
                        sm:h-[420px]
                        lg:h-[470px]
                        bg-white
                        rounded-xl sm:rounded-2xl
                        overflow-hidden
                        shadow-md hover:shadow-xl
                        border border-[#E8EDE5]
                        flex flex-col
                        transition-all duration-300
                        hover:-translate-y-1 sm:hover:-translate-y-2
                        group
                      "
                    >

                      {/* PRODUCT IMAGE */}
                      <div
                        className="
                          relative
                          h-[105px]
                          min-[380px]:h-[120px]
                          sm:h-[210px]
                          lg:h-[265px]
                          shrink-0
                          overflow-hidden
                          bg-[#F1F4ED]
                        "
                      >

                        <img
                          src={pot.image}
                          alt={pot.name}
                          loading="lazy"
                          className="
                            w-full h-full
                            object-cover
                            transition-transform duration-700
                            group-hover:scale-110
                          "
                        />

                        {/* CATEGORY BADGE */}
                        <div className="absolute top-1.5 left-1 sm:top-3 sm:left-3">

                          <span className="
                            flex items-center gap-1
                            bg-[#E8F1E5]
                            text-[#286344]
                            text-[8px] sm:text-xs
                            font-semibold
                            px-1.5 py-1
                            sm:px-3 sm:py-1.5
                            rounded-full shadow-md
                          ">
                            <Leaf size={10} className="sm:w-[13px] sm:h-[13px]" />
                            Premium Pots
                          </span>

                        </div>

                      </div>

                      {/* PRODUCT DETAILS */}
                      <div className="
                        p-2
                        min-[380px]:p-2.5
                        sm:p-4
                        lg:p-5
                        flex flex-col flex-1
                        min-w-0
                      ">

                        {/* PRODUCT NAME */}
                        <h2 className="
                          text-[11px]
                          min-[380px]:text-xs
                          sm:text-base
                          lg:text-lg
                          font-bold text-[#263D30]
                          line-clamp-2
                          leading-tight
                          min-h-[27px]
                          sm:min-h-0
                        ">
                          {pot.name}
                        </h2>

                        {/* DESCRIPTION */}
                        <p className="
                          text-[9px]
                          min-[380px]:text-[10px]
                          sm:text-xs
                          lg:text-sm
                          text-gray-500
                          mt-1 sm:mt-2
                          leading-4 sm:leading-5 lg:leading-6
                          line-clamp-2 sm:line-clamp-3
                        ">
                          {pot.tipInfo ||
                            pot.description ||
                            "Add natural beauty to your home with this beautiful pot."}
                        </p>

                        {/* PRICE AND VIEW BUTTON */}
                        <div className="
                          border-t border-[#E8EDE5]
                          mt-2 sm:mt-auto
                          pt-2 sm:pt-3 lg:pt-4
                        ">

                          <div className="flex items-center justify-between gap-1">

                            {/* PRICE */}
                            <div className="min-w-0">

                              <p className="text-[9px] sm:text-xs text-gray-400 font-medium">
                                Price
                              </p>

                              <p className="
                                text-sm
                                min-[380px]:text-base
                                sm:text-xl
                                lg:text-2xl
                                font-bold text-[#286344]
                                truncate
                              ">
                                ₹{pot.price}
                              </p>

                            </div>

                            {/* VIEW BUTTON */}
                            <Link
                              to="/payPage"
                              state={{ plant: pot }}
                              className="
                                bg-[#286344]
                                hover:bg-[#1F4D35]
                                text-white
                                px-2 py-1.5
                                min-[380px]:px-2.5
                                sm:px-4 sm:py-2
                                lg:px-5 lg:py-2.5
                                rounded-md sm:rounded-lg
                                text-[10px]
                                sm:text-xs
                                lg:text-sm
                                font-semibold
                                shadow-sm sm:shadow-md
                                transition-all duration-300
                                hover:scale-105 active:scale-95
                                min-w-[38px]
                                sm:min-w-[65px]
                                lg:min-w-[85px]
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

                ))}

              </div>

            </div>

            {/* PREVIOUS ARROW */}
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              aria-label="Previous pots"
              className="
                absolute
                left-0 sm:-left-2 md:-left-10
                top-1/2 -translate-y-1/2
                bg-[#286344] text-white
                p-1.5 sm:p-2.5 md:p-3
                rounded-full shadow-lg
                hover:bg-[#1F4D35]
                disabled:opacity-30
                disabled:cursor-not-allowed
                transition z-10
              "
            >
              <ChevronLeft size={20} className="sm:w-6 sm:h-6 md:w-7 md:h-7" />
            </button>

            {/* NEXT ARROW */}
            <button
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex}
              aria-label="Next pots"
              className="
                absolute
                right-0 sm:-right-2 md:-right-10
                top-1/2 -translate-y-1/2
                bg-[#286344] text-white
                p-1.5 sm:p-2.5 md:p-3
                rounded-full shadow-lg
                hover:bg-[#1F4D35]
                disabled:opacity-30
                disabled:cursor-not-allowed
                transition z-10
              "
            >
              <ChevronRight size={20} className="sm:w-6 sm:h-6 md:w-7 md:h-7" />
            </button>
          </>

        ) : (

          <div className="w-full py-16 text-center text-gray-500">
            No Pots available.
          </div>

        )}

        {/* VIEW ALL */}
        <div className="text-center mt-5 sm:mt-6">

          <Link
            to="/pots"
            style={{ color: "#286344" }}
            className="text-base sm:text-xl font-bold hover:underline"
          >
            View All
          </Link>

        </div>

      </div>

    </div>
  );
}

export default HomePots;
