
import Video from "../assets/Video.mp4";
import Navbar from "./Navbar.jsx";
import { Link } from "react-router-dom";
import Home1 from "../HomeFonction/Home1.jsx";
import Home2 from "../HomeFonction/Home2.jsx";
import Home3 from "../HomeFonction/Home3.jsx";
import WhatsNew from "./WhatsNew.jsx";
import FarmToHome from "../HomeFonction/FarmToHome.jsx";
import CustomerReviews from "../HomeFonction/CustomerReviews.jsx";

function Home() {

  return (
    <div className="w-full min-h-screen m-0 p-0 bg-gradient-to-r from-[#16094A] via-[#351052] to-[#65102F]">

      {/* Navbar */}
     

      {/* Hero Section */}
      <section className="relative w-full h-[350px] md:h-[500px] overflow-hidden m-0 p-0">

        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={Video} type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center px-6 md:px-10">

          <div className="max-w-3xl text-white">

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Bring Nature
              <br />
              Closer to You
            </h1>

            <p className="text-lg md:text-xl mt-6">
              Discover beautiful plants, seeds and gardening essentials
              for your home and garden.
            </p>

            {/* Buttons */}
            <div className="flex gap-4 mt-10 flex-wrap">

              <Link
                to="/"
                className="bg-white text-green-900 font-bold px-10 py-4 rounded-md hover:bg-green-600 hover:text-white transition"
              >
                Shop Plants
              </Link>

              <Link
                to="/seeds"
                className="border-2 border-white text-white font-bold px-10 py-4 rounded-md hover:bg-white hover:text-green-900 transition"
              >
                Shop Seeds
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* Other Sections */}
      <Home1 />
      <Home2 />
      <Home3 />
      <FarmToHome />
      <WhatsNew />
      <CustomerReviews />

    </div>
  );
}

export default Home;
