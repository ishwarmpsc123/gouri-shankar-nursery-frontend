
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function HomeCorporateGifting() {
  return (
    <section className="w-full min-w-0 bg-[#F8F7F1] pb-8 sm:pb-12">

      {/* FULL WIDTH BANNER */}
      <Link
        to="/corporate-gifting"
        className="relative block w-full min-w-0 overflow-hidden group shadow-md"
      >

        {/* BANNER IMAGE - Change image URL here */}
       
<img
  src="https://img.magnific.com/free-photo/lifestyles-education-wooden-relaxation-computer-keyboard_1122-2421.jpg?semt=ais_hybrid&w=740&q=80"
  alt="Corporate Plant Gifting"
  loading="eager"
  className="
    block
    w-full
    h-[280px]
    min-[380px]:h-[320px]
    min-[480px]:h-[350px]
    sm:h-[400px]
    md:h-[450px]
    lg:h-[500px]
    xl:h-[530px]
    object-cover
    object-center
  "
/>


        {/* OVERLAY */}
        <div className="
          absolute inset-0
          bg-gradient-to-r
          from-[#F4EBDD]/95
          via-[#F4EBDD]/75
          to-transparent
        "></div>

        {/* CONTENT */}
        <div className="
          absolute inset-0
          flex items-center
        ">

          <div className="
            w-full
            max-w-[1400px]
            mx-auto
            px-5
            min-[480px]:px-7
            sm:px-10
            md:px-14
            lg:px-20
            xl:px-24
          ">

            <p className="
              text-[10px]
              min-[380px]:text-xs
              sm:text-sm
              font-bold
              tracking-[2px]
              sm:tracking-[4px]
              uppercase
              text-[#548B57]
              mb-3
              sm:mb-5
            ">
              Gifting That Grows
            </p>

            <h2 className="
              text-3xl
              min-[380px]:text-4xl
              min-[480px]:text-5xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              font-bold
              text-[#14543C]
              leading-tight
            ">
              Corporate
              <br />
              Plant Gifting
            </h2>

            <p className="
              text-xs
              min-[380px]:text-sm
              sm:text-lg
              lg:text-xl
              text-[#24543E]
              mt-3
              sm:mt-5
              max-w-[450px]
              leading-relaxed
            ">
              Make every occasion special with beautiful plants and thoughtful green gifts.
            </p>

            <div className="
              mt-5
              sm:mt-8
              inline-flex
              items-center
              gap-2
              bg-white
              text-[#286344]
              font-bold
              text-xs
              sm:text-base
              px-4
              sm:px-7
              py-3
              sm:py-4
              rounded-lg
              shadow-md
              group-hover:bg-[#286344]
              group-hover:text-white
              transition-all
              duration-300
            ">
              ENQUIRE NOW
              <ArrowRight size={19} />
            </div>

          </div>

        </div>

      </Link>

    </section>
  );
}

export default HomeCorporateGifting;
