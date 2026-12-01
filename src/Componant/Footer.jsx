
import Logo from "../assets/Logo.png";
import { Link } from "react-router-dom";
import { Leaf, ArrowUpRight, Sprout } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#F8F7F1] text-[#263D30] border-t border-[#DCE8D9]">

      <div className="max-w-[1400px] mx-auto px-6 py-14">

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Section */}
          <div>

            <Link to="/home">
              <img
                src={Logo}
                alt="Gouri Shankar Nursery"
                className="w-24 h-24 object-contain mb-4"
              />
            </Link>

            <h2 className="text-2xl font-bold mb-3 text-[#244B35]">
              Gouri Shankar Nursery
            </h2>

            <p className="text-[#667568] leading-7">
              Bringing nature closer to your home. Explore beautiful plants,
              seeds and gardening products to make your surroundings greener.
            </p>

            <div className="flex items-center gap-2 mt-5 text-[#286344] font-semibold">
              <Leaf size={20} />
              <span>Grow Green, Live Green</span>
            </div>

          </div>


          {/* Quick Links */}
          <div>

            <h3 className="text-xl font-bold mb-5 text-[#244B35]">
              Quick Links
            </h3>

            <ul className="space-y-4 text-[#526457]">

              {/* Home + Pest Control Side by Side */}
              <li>
                <div className="flex items-center gap-5 flex-wrap">

                  <Link
                    to="/home"
                    className="flex items-center gap-2 hover:text-[#286344] transition duration-300"
                  >
                    <ArrowUpRight size={16} />
                    Home
                  </Link>

                  <Link
                    to="/pestControl"
                    className="flex items-center gap-2 text-[#286344] hover:text-[#1F4D35] transition duration-300"
                  >
                    <Sprout size={16} />
                    Pest Control
                  </Link>

                </div>
              </li>

              <li>
                <Link
                  to="/"
                  className="flex items-center gap-2 hover:text-[#286344] transition duration-300"
                >
                  <ArrowUpRight size={16} />
                  Plants
                </Link>
              </li>

              <li>
                <Link
                  to="/seeds"
                  className="flex items-center gap-2 hover:text-[#286344] transition duration-300"
                >
                  <ArrowUpRight size={16} />
                  Seeds
                </Link>
              </li>

              <li>
                <Link
                  to="/pots"
                  className="flex items-center gap-2 hover:text-[#286344] transition duration-300"
                >
                  <ArrowUpRight size={16} />
                  Pots
                </Link>
              </li>

              <li>
                <Link
                  to="/fertilizers"
                  className="flex items-center gap-2 hover:text-[#286344] transition duration-300"
                >
                  <ArrowUpRight size={16} />
                  Fertilizers
                </Link>
              </li>

              <li>
                <Link
                  to="/gardenTools"
                  className="flex items-center gap-2 hover:text-[#286344] transition duration-300"
                >
                  <ArrowUpRight size={16} />
                  Garden Tools
                </Link>
              </li>

            </ul>

          </div>


          {/* Shop Categories */}
          <div>

            <h3 className="text-xl font-bold mb-5 text-[#244B35]">
              Shop Categories
            </h3>

            <ul className="space-y-4 text-[#526457]">

              <li className="hover:text-[#286344] transition cursor-pointer">
                Gardening
              </li>

              <li className="hover:text-[#286344] transition cursor-pointer">
                Bulbs
              </li>

              <li className="hover:text-[#286344] transition cursor-pointer">
                Planters
              </li>

              <li className="hover:text-[#286344] transition cursor-pointer">
                Soil & Fertilizer
              </li>

              <li className="hover:text-[#286344] transition cursor-pointer">
                Gifts
              </li>

              <li className="hover:text-[#286344] transition cursor-pointer">
                Accessories
              </li>

            </ul>

          </div>


          {/* About Section */}
          <div>

            <h3 className="text-xl font-bold mb-5 text-[#244B35]">
              Let's Grow Together 🌱
            </h3>

            <p className="text-[#667568] leading-7 mb-6">
              Discover your perfect plant and create a peaceful,
              beautiful and healthy environment with nature.
            </p>

            {/* Explore Plants Button */}
            <Link
              to="/"
              className="flex items-center justify-center gap-2
              bg-[#286344] hover:bg-[#1F4D35]
              text-white font-bold px-6 py-3 rounded-xl
              shadow-md hover:scale-105
              transition-all duration-300"
            >
              Explore Plants
              <ArrowUpRight size={20} />
            </Link>


            {/* Login Button */}
            <Link
              to="/login"
              className="mt-4 flex items-center justify-center gap-3
              bg-[#E8F1E5] hover:bg-[#DCEAD7]
              text-[#286344] font-bold px-6 py-3 rounded-xl
              border border-[#DCE8D9]
              hover:scale-105 transition-all duration-300"
            >
              <Leaf size={20} />
              Login to Your Account
              <ArrowUpRight size={20} />
            </Link>

          </div>

        </div>


        {/* Bottom Footer */}
        <div className="border-t border-[#DCE8D9] mt-12 pt-6">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-[#667568] text-sm text-center">
              © {new Date().getFullYear()} Gouri Shankar Nursery.
              All Rights Reserved.
            </p>

            <p className="text-[#526457] text-sm flex items-center gap-2">
              Made with
              <span className="text-[#286344]">💚</span>
              for Nature
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
