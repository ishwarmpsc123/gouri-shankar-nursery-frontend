
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import plant1 from "../assets/plan.png";
import pot from "../assets/pot.png";
import diya from "../assets/diya.avif";
import soil from "../assets/soil.png";
import fertilizear from "../assets/fertilizear.png";
import seed from "../assets/seeds.png";
import tool from "../assets/tools.png";

function Home1() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = [
    { name: "Plants", image: plant1, link: "/plants" },
    { name: "Pots", image: pot, link: "/pots" },
    { name: "Soils", image: soil, link: "/fertilizers" },
    { name: "Fertilizers", image: fertilizear, link: "/fertilizers" },
    { name: "Seeds", image: seed, link: "/seeds" },
    { name: "Garden Tools", image: tool, link: "/gardenTools" },
    { name: "Pest Control", image: plant1, link: "/pestControl" },
  ];

  // Mobile slider settings
  const visibleCards = 5;
  const maxIndex = Math.max(0, categories.length - visibleCards);

  const trackWidth = `${(categories.length / visibleCards) * 100}%`;
  const slidePosition = (currentIndex * 100) / categories.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="w-full min-w-0 bg-[#F8F7F1] overflow-x-clip">

      {/* TOP BENEFITS SECTION */}
      <section className="w-full bg-[#F8F7F1] px-3 sm:px-5 md:px-8 py-3 sm:py-4">

        <div className="
          w-full max-w-[1170px]
          mx-auto bg-white rounded-xl
          grid grid-cols-2 md:grid-cols-4
          gap-y-5 sm:gap-y-6
          gap-x-2 sm:gap-x-4
          px-2 sm:px-5 py-4 sm:py-5
          shadow-md border border-[#E8EDE5]
        ">

          {/* BENEFIT 1 */}
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 min-w-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-[90px] md:h-[90px] rounded-full overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-kTByJ76Tr4ZUwx0sBnKIJJPOSSjjJai5qLKW_hriPg&s=10"
                alt="Pre Fertilised Soil"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full max-w-[180px] text-center text-sm sm:text-base md:text-lg font-bold text-[#263D30] leading-snug">
              90-Day Pre Fertilised Soil
            </div>
          </div>

          {/* BENEFIT 2 */}
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 min-w-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-[90px] md:h-[90px] rounded-full overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUGsZek7sgCHx53VhKxUry1V0wZaL_noHvLzZKBLrfFg&s=10"
                alt="Arrives Healthy"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full max-w-[180px] text-center text-sm sm:text-base md:text-lg font-bold text-[#263D30] leading-snug">
              Arrives Healthy
            </div>
          </div>

          {/* BENEFIT 3 */}
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 min-w-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-[90px] md:h-[90px] rounded-full overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSED0domWqRjtigiob_qnd52wEx8aAd754Xba47eSsFUQ&s=10"
                alt="Free Replacement"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full max-w-[180px] text-center text-sm sm:text-base md:text-lg font-bold text-[#263D30] leading-snug">
              Free Replacement
            </div>
          </div>

          {/* BENEFIT 4 */}
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 min-w-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-[90px] md:h-[90px] rounded-full overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS2ox5zNKfPyvwx8s3_Sy7lCBhJiBdQY-2w1WRyfyTJg&s=10"
                alt="Free Plant Care Support"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full max-w-[180px] text-center text-sm sm:text-base md:text-lg font-bold text-[#263D30] leading-snug">
              Free Plant Care Support
            </div>
          </div>

        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="
        w-full max-w-[1170px]
        mx-auto px-3 sm:px-5
        py-2 sm:py-3 md:py-4
      ">

        {/* MOBILE SLIDER */}
        <div className="sm:hidden">

          {/* SLIDER ARROWS */}
          <div className="flex justify-end items-center gap-2 mb-2">

            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              aria-label="Previous categories"
              className="
                w-8 h-8 flex items-center justify-center
                rounded-full border border-[#286344]
                text-[#286344]
                disabled:opacity-30 disabled:cursor-not-allowed
                active:scale-95 transition
              "
            >
              <ChevronLeft size={19} />
            </button>

            <button
              onClick={nextSlide}
              disabled={currentIndex === maxIndex}
              aria-label="Next categories"
              className="
                w-8 h-8 flex items-center justify-center
                rounded-full bg-[#286344] text-white
                disabled:opacity-30 disabled:cursor-not-allowed
                active:scale-95 transition
              "
            >
              <ChevronRight size={19} />
            </button>

          </div>

          {/* SLIDER VIEWPORT */}
          <div className="w-full overflow-hidden">

            <div
              className="flex items-start transition-transform duration-500 ease-in-out"
              style={{
                width: trackWidth,
                transform: `translateX(-${slidePosition}%)`,
              }}
            >
              {categories.map((category) => (
                <div
                  key={category.name}
                  className="shrink-0 min-w-0 flex justify-center px-1"
                  style={{
                    flex: `0 0 ${100 / categories.length}%`,
                  }}
                >
                  <Link
                    to={category.link}
                    className="
                      flex flex-col items-center
                      gap-1.5 w-full min-w-0 group
                    "
                  >
                    <div className="
                      w-[52px] h-[52px]
                      min-[380px]:w-[58px] min-[380px]:h-[58px]
                      rounded-full overflow-hidden
                      shadow-md shadow-[#DCE8D9]
                      transition duration-300
                      group-active:scale-95
                    ">
                      <img
                        src={category.image}
                        alt={category.name}
                        loading="lazy"
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>

                    <div className="
                      w-full text-center
                      text-[10px] min-[380px]:text-[11px]
                      font-bold text-[#263D30]
                      leading-tight
                      group-hover:text-[#548B57]
                    ">
                      {category.name}
                    </div>
                  </Link>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* TABLET AND DESKTOP GRID */}
        <div className="
          hidden sm:grid
          grid-cols-3 md:grid-cols-4 lg:grid-cols-7
          gap-x-3 sm:gap-x-5
          gap-y-5 sm:gap-y-6
          justify-items-center
        ">

          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.link}
              className="
                flex flex-col items-center
                gap-2 sm:gap-3
                group w-full min-w-0
              "
            >
              <div className="
                w-24 h-24
                sm:w-28 sm:h-28
                lg:w-[130px] lg:h-[130px]
                rounded-full overflow-hidden
                shadow-lg shadow-[#DCE8D9]
                transition duration-500
                group-hover:scale-110
              ">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              <div className="
                w-full text-center
                text-sm font-bold text-[#263D30]
                group-hover:text-[#548B57]
              ">
                {category.name}
              </div>
            </Link>
          ))}

        </div>
      </section>

      {/* BOTTOM DIYA IMAGE */}
      <div className="
        w-full mt-2 sm:mt-3 md:mt-5
        overflow-hidden
      ">
        <img
          src={diya}
          alt="Nursery"
          loading="lazy"
          className="
            block w-full h-auto
            max-h-[500px]
            object-cover object-center
          "
        />
      </div>

    </div>
  );
}

export default Home1;
