
import Video from "../assets/video.mp4";
import { Link } from "react-router-dom";

import Home1 from "../HomeFonction/Home1.jsx";
import Home2 from "../HomeFonction/Home2.jsx";
import Home3 from "../HomeFonction/Home3.jsx";
import WhatsNew from "./WhatsNew.jsx";
import FarmToHome from "../HomeFonction/FarmToHome.jsx";
import CustomerReviews from "../HomeFonction/CustomerReviews.jsx";
import HomePots from "../HomeFonction/HomePots.jsx";
import WelcomePopup from "./WelcomePopup.jsx";
import HomeCorporateGifting from "../HomeFonction/HomeCorporateGifting.jsx";

function Home() {
  return (
    <div className="
      w-full min-h-screen min-w-0
      m-0 p-0
      overflow-x-clip
      bg-gradient-to-r from-[#16094A] via-[#351052] to-[#65102F]
    ">

      {/* Welcome Popup */}
      <WelcomePopup />

      {/* Hero Section */}
      <section className="
        relative w-full min-w-0
        h-[380px]
        min-[480px]:h-[420px]
        sm:h-[450px]
        md:h-[500px]
        lg:h-[550px]
        overflow-hidden
        m-0 p-0
      ">

        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="
            absolute inset-0
            w-full h-full
            object-cover object-center
          "
        >
          <source src={Video} type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="
          absolute inset-0
          bg-black/40
        "></div>

        {/* Hero Content */}
        <div className="
          relative z-10
          w-full h-full
          flex items-center
          px-4 min-[380px]:px-5
          sm:px-6
          md:px-10
          lg:px-14
          py-6
        ">

          <div className="
            w-full
            max-w-3xl
            min-w-0
            text-white
          ">

            {/* Heading */}
            <h1 className="
              text-3xl
              min-[380px]:text-4xl
              sm:text-5xl
              md:text-6xl
              font-bold
              leading-tight
              break-words
            ">
              Bring Nature
              <br />
              Closer to You
            </h1>

            {/* Description */}
            <p className="
              text-sm
              min-[380px]:text-base
              sm:text-lg
              md:text-xl
              mt-4
              sm:mt-5
              md:mt-6
              max-w-2xl
              leading-relaxed
            ">
              Discover beautiful plants, seeds and gardening essentials
              for your home and garden.
            </p>

            {/* Buttons */}
            <div className="
              flex flex-wrap
              items-center
              gap-3
              sm:gap-4
              mt-6
              sm:mt-8
              md:mt-10
            ">

              <Link
                to="/plants"
                className="
                  inline-flex
                  items-center
                  justify-center
                  bg-white
                  text-green-900
                  font-bold
                  text-sm
                  sm:text-base
                  px-5
                  min-[380px]:px-6
                  sm:px-10
                  py-3
                  sm:py-4
                  rounded-md
                  hover:bg-green-600
                  hover:text-white
                  transition
                  duration-300
                  whitespace-nowrap
                "
              >
                Shop Plants
              </Link>

              <Link
                to="/seeds"
                className="
                  inline-flex
                  items-center
                  justify-center
                  border-2
                  border-white
                  text-white
                  font-bold
                  text-sm
                  sm:text-base
                  px-5
                  min-[380px]:px-6
                  sm:px-10
                  py-3
                  sm:py-4
                  rounded-md
                  hover:bg-white
                  hover:text-green-900
                  transition
                  duration-300
                  whitespace-nowrap
                "
              >
                Shop Seeds
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* Other Home Sections */}
      <div className="w-full min-w-0">

        <Home1 />

        <Home2 />

        <Home3 />

        <FarmToHome />

        <WhatsNew />

        <CustomerReviews />

        <HomePots />

                <HomeCorporateGifting />


      </div>

    </div>
  );
}

export default Home;
