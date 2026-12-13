
import { useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
  Star
} from "lucide-react";

function CustomerReviews() {
  const sliderRef = useRef(null);

  const reviews = [
    {
      id: 1,
      review:
        "Couldn't be happier with my purchase. The plant looks great, and the customer service is super helpful.",
      name: "Bharat Sayaji",
      city: "Mumbai",
      image: "https://i.pravatar.cc/100?img=12"
    },
    {
      id: 2,
      review:
        "My Monstera came bigger, bushier than expected - and alive after 3 days in transit to Jaipur.",
      name: "Nandini Shah",
      city: "Jaipur",
      image: "https://i.pravatar.cc/100?img=47"
    },
    {
      id: 3,
      review:
        "The WhatsApp support saved my Fiddle-leaf when the leaves yellowed. Felt like calling a friend.",
      name: "Aditya Menon",
      city: "Bengaluru",
      image: "https://i.pravatar.cc/100?img=13"
    },
    {
      id: 4,
      review:
        "Finally found a nursery that delivers healthy plants. The packaging was amazing and every plant arrived safely.",
      name: "Priya Sharma",
      city: "Pune",
      image: "https://i.pravatar.cc/100?img=44"
    },
    {
      id: 5,
      review:
        "The plants look even more beautiful in person. Excellent quality and wonderful customer support.",
      name: "Rahul Patil",
      city: "Nashik",
      image: "https://i.pravatar.cc/100?img=11"
    },
    {
      id: 6,
      review:
        "I ordered plants for my balcony garden. They arrived fresh, healthy and beautifully packed.",
      name: "Sneha Desai",
      city: "Ahmedabad",
      image: "https://i.pravatar.cc/100?img=45"
    },
    {
      id: 7,
      review:
        "Amazing collection of indoor plants. The quality is excellent and the plants are growing beautifully.",
      name: "Karan Mehta",
      city: "Delhi",
      image: "https://i.pravatar.cc/100?img=14"
    },
    {
      id: 8,
      review:
        "A wonderful experience from ordering to delivery. I will definitely recommend this nursery to everyone.",
      name: "Ananya Rao",
      city: "Hyderabad",
      image: "https://i.pravatar.cc/100?img=49"
    }
  ];

  const scrollSlider = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector(".review-card");
    if (!card) return;

    const isDesktop = window.innerWidth >= 1024;
    const visibleCards = isDesktop ? 3 : 2;

    const styles = window.getComputedStyle(slider);
    const gap = parseFloat(styles.columnGap) || 0;

    const scrollAmount =
      (card.getBoundingClientRect().width + gap) * visibleCards;

    slider.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth"
    });
  };

  return (
<section className="w-full bg-[#FFF7F5] overflow-hidden pt-8 sm:pt-10 md:pt-0 pb-8 sm:pb-10 md:pb-12">      {/* Heading */}
      <div className="text-center px-4 mb-8 sm:mb-10 md:mb-12">
        <h1 className="text-[#171717] font-bold font-serif
          text-2xl sm:text-4xl md:text-[54px]
          leading-tight">
          1,00,000+ plant parents and counting.
        </h1>
      </div>

      {/* Review Slider */}
      <div className="relative w-full">

        {/* Left Arrow */}
        <button
          onClick={() => scrollSlider("left")}
          className="absolute left-1 sm:left-3 md:left-5 top-1/2
          -translate-y-1/2 z-20
          w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11
          rounded-full bg-[#07563D] text-white
          flex items-center justify-center
          shadow-lg transition-all duration-300
          hover:bg-[#043F2C] hover:scale-110"
          aria-label="Previous reviews"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scrollSlider("right")}
          className="absolute right-1 sm:right-3 md:right-5 top-1/2
          -translate-y-1/2 z-20
          w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11
          rounded-full bg-[#07563D] text-white
          flex items-center justify-center
          shadow-lg transition-all duration-300
          hover:bg-[#043F2C] hover:scale-110"
          aria-label="Next reviews"
        >
          <ChevronRight size={22} />
        </button>

        {/* Cards Container */}
        <div
          ref={sliderRef}
          className="flex gap-3 sm:gap-5 md:gap-6
          overflow-x-auto scroll-smooth
          px-11 sm:px-14 md:px-16
          pt-3 pb-5"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none"
          }}
        >

          {reviews.map((item, index) => (
            <div
              key={item.id}
              className={`review-card flex-none
              rounded-2xl sm:rounded-[20px]
              min-h-[230px] sm:min-h-[280px] md:min-h-[300px]
              p-3
              sm:px-6 sm:pt-5 sm:pb-6
              md:px-8 md:pt-5 md:pb-8
              flex flex-col
              transition-all duration-300 ease-out
              hover:-translate-y-1 hover:shadow-xl
              ${
                index % 2 === 0
                  ? "bg-[#D6D3CB]"
                  : "bg-[#E5B5D5]"
              }`}
            >

              {/* Review Content */}
              <div>

                {/* Stars */}
                <div className="flex items-center gap-1 mb-3 sm:mb-5 md:mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 flex-shrink-0"
                      fill="#07563D"
                      color="#07563D"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-[#07563D]
                  text-[13px] sm:text-base md:text-lg lg:text-[21px]
                  font-semibold leading-[1.45] sm:leading-[1.55]
                  font-sans break-words">
                  "{item.review}"
                </p>

              </div>

              {/* Customer Details */}
              <div className="flex items-center gap-2 sm:gap-3
                mt-4 sm:mt-5 md:mt-6
                pt-3 sm:pt-4
                border-t border-[#07563D]/15">

                {/* Customer Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-9 h-9 sm:w-12 sm:h-12 md:w-[54px] md:h-[54px]
                  rounded-full object-cover
                  border-2 border-white/70 flex-shrink-0"
                />

                {/* Name and City */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <h3 className="text-[#102D24]
                      font-bold text-xs sm:text-sm md:text-base
                      leading-tight">
                      {item.name}
                    </h3>

                    <BadgeCheck
                      className="w-4 h-4 md:w-[18px] md:h-[18px] flex-shrink-0"
                      fill="#269BEF"
                      color="white"
                      strokeWidth={2}
                    />
                  </div>

                  <p className="text-[#35483F]
                    text-[11px] sm:text-sm mt-1">
                    {item.city}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>

      {/* Responsive Card Width */}
      <style>{`
        .review-card {
          box-sizing: border-box;
          width: calc((100vw - 100px) / 2);
        }

        @media (min-width: 640px) {
          .review-card {
            width: calc((100vw - 160px) / 2);
          }
        }

        @media (min-width: 1024px) {
          .review-card {
            width: calc((100vw - 176px) / 3);
          }
        }
      `}</style>

    </section>
  );
}

export default CustomerReviews;
