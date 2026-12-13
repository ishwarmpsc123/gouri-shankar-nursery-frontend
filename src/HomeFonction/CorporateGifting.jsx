
import { useState } from "react";
import {
  Leaf,
  CheckCircle2,
  Building2,
  Phone,
  Mail,
  User,
  MapPin
} from "lucide-react";

function CorporateGifting() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    quantity: "",
    delivery: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    setFormData({
      name: "",
      phone: "",
      email: "",
      company: "",
      quantity: "",
      delivery: ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const inputClass = `
    w-full min-w-0
    h-12 sm:h-14
    px-4
    bg-white
    border border-gray-300
    rounded-lg
    outline-none
    text-sm sm:text-base
    text-gray-800
    placeholder:text-gray-400
    focus:border-[#286344]
    focus:ring-2 focus:ring-[#286344]/10
    transition
  `;

  const labelClass = "block text-sm sm:text-base font-semibold text-[#263D30] mb-2";

  return (
    <div className="min-h-screen w-full bg-[#F8F7F1] overflow-x-clip">

      {/* HEADER */}
      <div className="bg-[#F8F7F1] px-4 pt-10 sm:pt-14 pb-8 sm:pb-10 text-center">

        <div className="flex justify-center items-center gap-2 text-[#286344] mb-4">
          <Leaf size={23} />

          <span className="text-xs sm:text-sm font-bold tracking-[2px]">
            GOURI SHANKAR NURSERY
          </span>
        </div>

        <h1 className="text-2xl min-[380px]:text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14543C]">
          Corporate Gifting Made Easy.
        </h1>

        <p className="text-sm sm:text-base lg:text-lg text-gray-700 mt-4 max-w-3xl mx-auto leading-relaxed">
          Custom gifts, beautiful plants, and bulk delivery — curated for your team, clients, and partners.
        </p>

      </div>

      {/* FORM SECTION */}
      <div className="px-3 sm:px-5 lg:px-8 pb-12 sm:pb-16">

        <div className="max-w-[1120px] mx-auto">

          <div className="bg-white sm:bg-transparent rounded-xl sm:rounded-none p-4 min-[480px]:p-6 sm:p-0">

            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">

                <CheckCircle2 className="text-green-700 shrink-0 mt-0.5" />

                <div>
                  <h3 className="font-bold text-green-800">
                    Thank you for your enquiry!
                  </h3>

                  <p className="text-sm text-green-700 mt-1">
                    Your form has been submitted successfully.
                  </p>
                </div>

              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* PERSONAL DETAILS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-5 sm:gap-y-6">

                {/* NAME */}
                <div>
                  <label className={labelClass}>
                    Name*
                  </label>

                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className={`${inputClass} pl-11`}
                      required
                    />
                  </div>
                </div>

                {/* PHONE */}
                <div>
                  <label className={labelClass}>
                    Phone*
                  </label>

                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      minLength={10}
                      maxLength={15}
                      className={`${inputClass} pl-11`}
                      required
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div>
                  <label className={labelClass}>
                    Email*
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter email address"
                      className={`${inputClass} pl-11`}
                      required
                    />
                  </div>
                </div>

                {/* COMPANY */}
                <div>
                  <label className={labelClass}>
                    Company Name*
                  </label>

                  <div className="relative">
                    <Building2
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Enter company name"
                      className={`${inputClass} pl-11`}
                      required
                    />
                  </div>
                </div>

              </div>

              {/* QUANTITY */}
              <div className="mt-7 sm:mt-9">

                <label className={labelClass}>
                  Minimum Order Quantity*
                </label>

                <div className="flex flex-wrap gap-x-5 sm:gap-x-9 gap-y-4 mt-4">

                  {["50 - 100", "100 - 200", "200+"].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-2.5 cursor-pointer text-sm sm:text-base text-gray-800"
                    >
                      <input
                        type="radio"
                        name="quantity"
                        value={item}
                        checked={formData.quantity === item}
                        onChange={handleChange}
                        required
                        className="w-5 h-5 accent-[#16834A] cursor-pointer"
                      />

                      {item}
                    </label>
                  ))}

                </div>

              </div>

              {/* DELIVERY LOCATION */}
              <div className="mt-7 sm:mt-9">

                <label className={labelClass}>
                  Delivery Locations*
                </label>

                <div className="flex flex-wrap gap-x-6 sm:gap-x-10 gap-y-4 mt-4">

                  {["Single Location", "Multiple Locations"].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-2.5 cursor-pointer text-sm sm:text-base text-gray-800"
                    >
                      <input
                        type="radio"
                        name="delivery"
                        value={item}
                        checked={formData.delivery === item}
                        onChange={handleChange}
                        required
                        className="w-5 h-5 accent-[#16834A] cursor-pointer"
                      />

                      {item}
                    </label>
                  ))}

                </div>

              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="
                  w-full mt-9 sm:mt-11
                  min-h-[52px] sm:min-h-[64px]
                  bg-[#16834A]
                  hover:bg-[#126C3D]
                  active:scale-[0.99]
                  text-white
                  text-base sm:text-lg
                  font-bold
                  rounded-xl
                  shadow-sm
                  transition-all duration-300
                  flex items-center justify-center gap-2
                "
              >
                Get a Call Back
                <Phone size={19} />
              </button>

              <p className="text-center text-xs sm:text-sm text-gray-500 mt-4">
                We would love to help you make your corporate gifting special.
              </p>

            </form>

          </div>

        </div>

      </div>

      {/* FOOTER */}
      <div className="text-center border-t border-[#E4E8DD] py-5 px-3 text-xs sm:text-sm text-gray-500">
        © Gouri Shankar Nursery. Growing happiness, naturally.
      </div>

    </div>
  );
}

export default CorporateGifting;
