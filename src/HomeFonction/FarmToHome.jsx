
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function FarmToHome() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const farmStories = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900",
      title: "Grown at our farm",
      description:
        "Nurtured in our Pune farm for 4–8 weeks before reaching you."
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=900",
      title: "3-step quality check",
      description:
        "Only the healthiest plants make their way to your home."
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=900",
      title: "Survival packaging",
      description:
        "Carefully packed to protect your plants during delivery."
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900",
      title: "After-sales support",
      description:
        "We care for your plants even after they reach your doorstep."
    }
  ];

  const visibleCards = 3;
  const maxIndex = Math.max(0, farmStories.length - visibleCards);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const trackWidth =
    `${(farmStories.length * 100) / visibleCards}%`;

  const slidePosition =
    (currentIndex * 100) / farmStories.length;

  return (
    <section className="w-full bg-[#009650] overflow-hidden py-5 sm:py-7">

      {/* HEADING */}
      <div className="text-center px-3 sm:px-4 mb-5 sm:mb-7">

        <h1
          className="
            text-white font-bold font-serif
            text-2xl sm:text-4xl md:text-[52px]
            leading-tight
          "
        >
          From Our Farm to Your Home
        </h1>

        <p
          className="
            text-white text-xs sm:text-base md:text-lg
            leading-relaxed mt-2 sm:mt-3
            max-w-[700px] mx-auto
          "
        >
          Every plant is nurtured with care, hand-picked, and packed
          <br className="hidden sm:block" />
          to survive the journey - not just reach your doorstep.
        </p>

      </div>

      {/* CARDS SLIDER */}
      <div
        className="
          w-full max-w-[1170px]
          mx-auto
          relative
          px-8 sm:px-10 lg:px-0
        "
      >

        {/* LEFT ARROW */}
        <button
          onClick={prevSlide}
          disabled={currentIndex === 0}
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
          aria-label="Previous cards"
        >
          <ChevronLeft size={19} className="sm:w-7 sm:h-7" />
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={nextSlide}
          disabled={currentIndex === maxIndex}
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
          aria-label="Next cards"
        >
          <ChevronRight size={19} className="sm:w-7 sm:h-7" />
        </button>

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

            {farmStories.map((item) => (

              <div
                key={item.id}
                className="shrink-0 min-w-0 p-1 sm:p-2 flex"
                style={{
                  flex: `0 0 ${100 / farmStories.length}%`
                }}
              >

                {/* CARD */}
                <div
                  className="
                    group
                    w-full h-full
                    bg-[#07563D]
                    rounded-xl sm:rounded-2xl
                    overflow-hidden
                    border border-white/10
                    shadow-md
                    flex flex-col
                    transition-all duration-500
                    hover:-translate-y-1 sm:hover:-translate-y-2
                    hover:shadow-xl
                    hover:border-white/40
                  "
                >

                  {/* IMAGE */}
                  <div
                    className="
                      w-full
                      h-[110px]
                      min-[380px]:h-[125px]
                      sm:h-[190px]
                      md:h-[200px]
                      shrink-0
                      overflow-hidden
                    "
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="
                        w-full h-full
                        object-cover
                        transition-transform duration-700
                        group-hover:scale-110
                      "
                    />
                  </div>

                  {/* CONTENT */}
                  <div
                    className="
                      w-full flex flex-col flex-1
                      min-h-[115px] sm:min-h-[145px]
                      px-2 py-2.5
                      sm:px-4 sm:py-4
                      text-center text-white
                      transition-colors duration-500
                      group-hover:bg-[#06452F]
                    "
                  >

                    <h2
                      className="
                        text-[11px]
                        min-[380px]:text-xs
                        sm:text-lg md:text-xl
                        font-bold font-serif
                        leading-tight
                        min-h-[28px]
                        sm:min-h-[30px]
                        mb-1 sm:mb-2
                        line-clamp-2
                      "
                    >
                      {item.title}
                    </h2>

                    <p
                      className="
                        text-[10px]
                        min-[380px]:text-[11px]
                        sm:text-sm
                        leading-relaxed
                        text-white/90
                        line-clamp-3
                      "
                    >
                      {item.description}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default FarmToHome;
