
import { useState } from "react";
import Logo from "../assets/Logo.png";
import { Link } from "react-router-dom";

import {
  Phone,
  Mail,
  X,
  ArrowRight,
  Leaf,
  ArrowUpRight
} from "lucide-react";

function Footer() {
  const [showContact, setShowContact] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email address.");
      return;
    }

    window.location.href =
      `mailto:ishwar.kende24@gmail.com?subject=${encodeURIComponent(
        "Newsletter Subscription"
      )}&body=${encodeURIComponent(
        "Please subscribe my email: " + email
      )}`;
  };

  const socialIcons = [
    { icon: "f", label: "Facebook" },
    { icon: "◎", label: "Instagram" },
    { icon: "▶", label: "YouTube" },
    { icon: "in", label: "LinkedIn" },
    { icon: "𝕏", label: "X" }
  ];

  const headingClass =
    "text-xs sm:text-lg font-bold text-[#FFD21F] mb-3 sm:mb-4";

  const linkClass =
    "text-[#C5D9D0] hover:text-white transition-all duration-300 text-[11px] sm:text-sm break-words";

  return (
    <footer className="w-full bg-[#064E3B] text-white">

      {/* Get In Touch Banner - Original Design */}
      <section className="bg-[#F8F7F1] px-4 sm:px-6 pt-6 pb-0">

        <div className="
          relative overflow-hidden
          max-w-[1450px] mx-auto
          rounded-2xl
          bg-gradient-to-r from-[#00A65A] to-[#087443]
          px-5 sm:px-8 md:px-12
          py-6 sm:py-8
          flex flex-col sm:flex-row
          items-center justify-between
          gap-5
          shadow-lg
        ">

          <div className="relative z-10 text-center sm:text-left">
            <p className="text-white/80 text-xs font-semibold tracking-widest mb-2">
              WE ARE HERE FOR YOU
            </p>

            <h2 className="
              text-xl sm:text-2xl md:text-3xl
              font-bold font-serif
              leading-tight
            ">
              Stuck with plant care?
              <br className="hidden sm:block" />
              We're here to help.
            </h2>
          </div>

          <button
            onClick={() => setShowContact(true)}
            className="
              relative z-10 shrink-0
              inline-flex items-center justify-center gap-2
              bg-[#064E3B]
              hover:bg-[#033C2D]
              text-white font-bold
              px-7 py-3
              rounded-full
              text-sm
              shadow-md
              transition-all duration-300
              hover:scale-105
            "
          >
            Get In Touch
            <ArrowUpRight size={17} />
          </button>

        </div>
      </section>

      {/* Main Footer */}
      <div className="
        max-w-[1450px] mx-auto
        px-5 sm:px-8 lg:px-10
        pt-10 sm:pt-12
        pb-6
      ">

        <div className="
          grid
          grid-cols-1
          lg:grid-cols-5
          gap-x-8
          gap-y-8
        ">

          {/* Brand Section */}
          <div className="lg:col-span-2">

            <Link to="/" className="inline-block">
              <img
                src={Logo}
                alt="Gouri Shankar Nursery"
                className="w-40 sm:w-48 h-auto object-contain"
              />
            </Link>

            <p className="
              text-[#C5D9D0]
              text-sm leading-6
              mt-3
              max-w-[390px]
            ">
              Bring nature closer to your home. Explore beautiful
              plants, quality pots and gardening essentials.
            </p>

            {/* Newsletter */}
            <form
              onSubmit={handleSubscribe}
              className="
                flex items-center
                bg-[#17654F]
                rounded-lg
                overflow-hidden
                border border-[#39856C]
                focus-within:border-[#FFD21F]
                transition-all duration-300
                max-w-[340px]
                mt-4
              "
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="
                  w-full min-w-0
                  bg-transparent
                  px-3 py-3
                  text-white
                  placeholder:text-[#A7C5B8]
                  outline-none text-sm
                "
                required
              />

              <button
                type="submit"
                className="
                  shrink-0 w-11 h-11
                  flex items-center justify-center
                  text-white hover:text-[#FFD21F]
                  transition
                "
                aria-label="Subscribe by email"
              >
                <ArrowRight size={21} />
              </button>
            </form>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 mt-5">

              {socialIcons.map((item) => (
                <div
                  key={item.label}
                  title={item.label}
                  aria-label={item.label}
                  className="
                    w-9 h-9
                    rounded-full
                    bg-[#FFD21F]
                    text-[#064E3B]
                    flex items-center justify-center
                    font-bold text-base
                    hover:bg-white
                    hover:-translate-y-1
                    transition-all duration-300
                    cursor-pointer
                  "
                >
                  {item.icon}
                </div>
              ))}

            </div>
          </div>

          {/* Three Parallel Footer Columns */}
          <div className="
            lg:col-span-3
            grid grid-cols-3
            gap-x-3 sm:gap-x-6 lg:gap-x-8
          ">

            {/* Shop */}
            <div className="min-w-0">

              <h3 className={headingClass}>Shop</h3>

              <ul className="space-y-2 sm:space-y-2.5">
                <li>
                  <Link to="/plants" className={linkClass}>
                    Plants
                  </Link>
                </li>

                <li>
                  <Link to="/seeds" className={linkClass}>
                    Seeds
                  </Link>
                </li>

                <li>
                  <Link to="/pots" className={linkClass}>
                    Pots & Planters
                  </Link>
                </li>

                <li>
                  <Link to="/" className={linkClass}>
                    Best Sellers
                  </Link>
                </li>

                <li>
                  <Link to="/" className={linkClass}>
                    New Arrivals
                  </Link>
                </li>

                <li>
                  <Link to="/fertilizers" className={linkClass}>
                    Fertilizers
                  </Link>
                </li>
              </ul>

            </div>

            {/* About Us */}
            <div className="min-w-0">

              <h3 className={headingClass}>About Us</h3>

              <ul className="space-y-2 sm:space-y-2.5">
                {[
                  "Our Story",
                  "Careers",
                  "Our Nursery",
                  "Garden Services",
                  "Grow Green, Live Green"
                ].map((item) => (
                  <li key={item}>
                    <span className={linkClass}>
                      {item}
                    </span>
                  </li>
                ))}

                <li>
                  <button
                    onClick={() => setShowContact(true)}
                    className={linkClass}
                  >
                    Contact Us
                  </button>
                </li>
              </ul>

            </div>

            {/* Help */}
            <div className="min-w-0">

              <h3 className={headingClass}>Help</h3>

              <ul className="space-y-2 sm:space-y-2.5">
                {[
                  "🌿 Plant Guarantee",
                  "Shipping",
                  "Care Guides",
                  "FAQ",
                  "Track Order",
                  "Order Related Policy"
                ].map((item) => (
                  <li key={item}>
                    <span className={linkClass}>
                      {item}
                    </span>
                  </li>
                ))}

                <li>
                  <button
                    onClick={() => setShowContact(true)}
                    className={linkClass}
                  >
                    Contact
                  </button>
                </li>
              </ul>

            </div>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="
          border-t border-[#39806A]/60
          mt-9 pt-5
          flex flex-col sm:flex-row
          justify-between items-center
          gap-3
        ">

          <p className="text-[#B8D4C8] text-xs sm:text-sm text-center">
            © {new Date().getFullYear()} Gouri Shankar Nursery. All Rights Reserved.
          </p>

          <p className="
            text-[#D1E4DB] text-xs sm:text-sm
            flex items-center gap-2
          ">
            Made with
            <span className="text-red-400 text-base">♥</span>
            for Nature
            <Leaf size={16} className="text-[#FFD21F]" />
          </p>

        </div>

      </div>

      {/* Contact Popup */}
      {showContact && (
        <div
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            bg-black/60 backdrop-blur-sm
            px-4 py-6
          "
          onClick={() => setShowContact(false)}
        >

          <div
            role="dialog"
            aria-modal="true"
            className="
              relative w-full max-w-[420px]
              bg-[#F8F7F1]
              rounded-2xl
              shadow-2xl
              p-6 sm:p-8
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close */}
            <button
              onClick={() => setShowContact(false)}
              className="
                absolute top-3 right-3
                w-9 h-9 rounded-full
                bg-[#E8F1E5]
                text-[#526457]
                hover:bg-red-100 hover:text-red-600
                flex items-center justify-center
                transition
              "
              aria-label="Close contact popup"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="text-center mb-6">

              <div className="
                w-14 h-14 mx-auto mb-3
                bg-[#E8F1E5]
                rounded-xl
                flex items-center justify-center
              ">
                <Leaf size={29} className="text-[#286344]" />
              </div>

              <h2 className="text-2xl font-bold text-[#244B35]">
                Get In Touch
              </h2>

              <p className="text-[#667568] mt-2 text-sm">
                We're always happy to help you!
              </p>
            </div>

            {/* Phone */}
            <a
              href="tel:8888433362"
              className="
                flex items-center gap-3
                p-3.5 mb-3
                bg-white border border-[#DCE8D9]
                rounded-xl
                hover:bg-[#E8F1E5]
                transition
              "
            >
              <div className="
                w-11 h-11 shrink-0
                rounded-xl bg-[#E8F1E5]
                flex items-center justify-center
              ">
                <Phone size={20} className="text-[#286344]" />
              </div>

              <div>
                <p className="text-xs text-[#667568]">Call Us</p>
                <p className="font-bold text-[#244B35]">
                  8888433362
                </p>
              </div>

              <ArrowUpRight size={18} className="ml-auto text-[#286344]" />
            </a>

            {/* Email */}
            <a
              href="mailto:ishwar.kende24@gmail.com"
              className="
                flex items-center gap-3
                p-3.5
                bg-white border border-[#DCE8D9]
                rounded-xl
                hover:bg-[#E8F1E5]
                transition
              "
            >
              <div className="
                w-11 h-11 shrink-0
                rounded-xl bg-[#E8F1E5]
                flex items-center justify-center
              ">
                <Mail size={20} className="text-[#286344]" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[#667568]">Email Us</p>
                <p className="text-sm font-bold text-[#244B35] break-all">
                  ishwar.kende24@gmail.com
                </p>
              </div>

              <ArrowUpRight size={18} className="ml-auto shrink-0 text-[#286344]" />
            </a>

            <button
              onClick={() => setShowContact(false)}
              className="
                w-full mt-5 py-3
                rounded-xl
                bg-[#286344]
                hover:bg-[#1F4D35]
                text-white font-bold
                transition
              "
            >
              Close
            </button>

          </div>
        </div>
      )}

    </footer>
  );
}

export default Footer;
