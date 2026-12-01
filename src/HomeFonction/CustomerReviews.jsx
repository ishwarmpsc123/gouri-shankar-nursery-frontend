
import { useRef } from "react";
import { ChevronLeft, ChevronRight, BadgeCheck, Star } from "lucide-react";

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
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction === "left" ? -480 : 480,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="w-full bg-[#FFF7F5] py-12 md:py-16 overflow-hidden">

      {/* Heading */}
      <div className="text-center px-4 mb-10 md:mb-12">
        <h1 className="text-[#171717] font-bold font-serif
          text-3xl sm:text-4xl md:text-[54px]
          leading-tight">
          1,00,000+ plant parents and counting.
        </h1>
      </div>

      {/* Review Slider */}
      <div className="relative w-full">

        {/* Left Arrow */}
        <button
          onClick={() => scrollSlider("left")}
          className="absolute left-3 md:left-5 top-1/2
          -translate-y-1/2 z-20
          w-11 h-11 rounded-full
          bg-[#07563D] text-white
          flex items-center justify-center
          shadow-lg transition-all duration-300
          hover:bg-[#043F2C] hover:scale-110"
          aria-label="Previous reviews"
        >
          <ChevronLeft size={25} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scrollSlider("right")}
          className="absolute right-3 md:right-5 top-1/2
          -translate-y-1/2 z-20
          w-11 h-11 rounded-full
          bg-[#07563D] text-white
          flex items-center justify-center
          shadow-lg transition-all duration-300
          hover:bg-[#043F2C] hover:scale-110"
          aria-label="Next reviews"
        >
          <ChevronRight size={25} />
        </button>

        {/* Cards */}
        <div
          ref={sliderRef}
          className="flex gap-5 md:gap-6
          overflow-x-auto scroll-smooth
          px-12 md:px-16 pb-4 pt-2"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none"
          }}
        >

          {reviews.map((item, index) => (
            <div
              key={item.id}
              className={`flex-none
              w-[290px] sm:w-[380px] md:w-[450px]
              min-h-[320px] md:min-h-[320px]
              rounded-[20px]
              p-6 sm:p-8 md:p-10
              flex flex-col justify-between
              transition-all duration-300 ease-out
              hover:-translate-y-2
              hover:shadow-xl
              ${
                index % 2 === 0
                  ? "bg-[#D6D3CB]"
                  : "bg-[#E5B5D5]"
              }`}
            >

              {/* Review Content */}
              <div>

                {/* Stars */}
                <div className="flex gap-[3px] mb-7">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={27}
                      fill="#07563D"
                      color="#07563D"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-[#07563D]
                  text-lg sm:text-xl md:text-[24px]
                  font-semibold leading-[1.4]
                  font-sans">
                  "{item.review}"
                </p>

              </div>

              {/* Customer Details */}
              <div className="flex items-center gap-4 mt-8">

                {/* Customer Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[56px] h-[56px]
                  rounded-full object-cover
                  border-2 border-white/50"
                />

                {/* Name and City */}
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-[#102D24]
                      font-bold text-base md:text-lg">
                      {item.name}
                    </h3>

                    <BadgeCheck
                      size={19}
                      fill="#269BEF"
                      color="white"
                      strokeWidth={2}
                    />
                  </div>

                  <p className="text-[#35483F]
                    text-sm md:text-base">
                    {item.city}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default CustomerReviews;
