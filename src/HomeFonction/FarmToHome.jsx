
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function FarmToHome() {
  const sliderRef = useRef(null);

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

  const scrollSlider = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction === "left" ? -320 : 320,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="w-full bg-[#009650] overflow-hidden py-6 md:py-7">

      {/* Heading Section */}
      <div className="text-center px-4 mb-6 md:mb-7">
        <h1
          className="text-white font-bold font-serif
          text-3xl sm:text-4xl md:text-[52px]
          leading-tight"
        >
          From Our Farm to Your Home
        </h1>

        <p
          className="text-white text-sm sm:text-base md:text-lg
          leading-relaxed mt-3 max-w-[700px] mx-auto"
        >
          Every plant is nurtured with care, hand-picked, and packed
          <br className="hidden sm:block" />
          to survive the journey - not just reach your doorstep.
        </p>
      </div>

      {/* Cards Slider */}
      <div className="relative w-full">

        {/* Left Arrow */}
        <button
          onClick={() => scrollSlider("left")}
          className="absolute left-3 sm:left-6 top-[38%]
          -translate-y-1/2 z-20 w-10 h-10
          rounded-full bg-[#07563D]/90 hover:bg-[#06452F]
          text-white flex items-center justify-center
          transition duration-300 shadow-lg
          hover:scale-110 active:scale-95"
          aria-label="Previous cards"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scrollSlider("right")}
          className="absolute right-3 sm:right-6 top-[38%]
          -translate-y-1/2 z-20 w-10 h-10
          rounded-full bg-[#07563D]/90 hover:bg-[#06452F]
          text-white flex items-center justify-center
          transition duration-300 shadow-lg
          hover:scale-110 active:scale-95"
          aria-label="Next cards"
        >
          <ChevronRight size={24} />
        </button>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto
          scroll-smooth px-12 sm:px-16 pb-4 pt-2"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none"
          }}
        >
          {farmStories.map((item) => (
            <div
              key={item.id}
              className="group flex-none w-[260px] sm:w-[280px] md:w-[300px]
              rounded-[18px] overflow-hidden
              bg-[#07563D]
              border border-white/10
              shadow-md
              transition-all duration-500 ease-out
              hover:-translate-y-3
              hover:shadow-[0_20px_40px_rgba(0,0,0,0.30)]
              hover:border-white/40
              cursor-pointer"
            >

              {/* Card Image */}
              <div
                className="w-full h-[185px] sm:h-[200px]
                md:h-[215px] overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-110"
                />
              </div>

              {/* Card Content */}
              <div
                className="w-full min-h-[125px] px-4 py-4
                text-center text-white
                transition-colors duration-500
                group-hover:bg-[#06452F]"
              >
                <h2
                  className="text-lg md:text-xl
                  font-bold font-serif mb-1
                  transition-transform duration-500
                  group-hover:-translate-y-1"
                >
                  {item.title}
                </h2>

                <p
                  className="text-xs md:text-sm
                  leading-relaxed text-white/90
                  transition-colors duration-500
                  group-hover:text-white"
                >
                  {item.description}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FarmToHome;
