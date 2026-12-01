
import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductForm from "./ProductForm.jsx";
import axios from "axios";
import { PRODUCT_API } from "../api.js";

function FertilizerList() {

  const location = useLocation();

  const [showForm, setShowForm] = useState(
    location.state?.openForm || false
  );

  const [fertilizerList, setFertilizerList] = useState([]);

  useEffect(() => {
    axios.get(`${PRODUCT_API}/product/fertilizer/all`)
      .then((response) => {
        setFertilizerList(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  function addFertilizer(newFertilizer) {
    setFertilizerList((prevList) => [...prevList, newFertilizer]);
    setShowForm(false);
  }

  return (
    <div className="min-h-screen bg-[#F8F7F1] -mt-10 pb-16">

      {/* Title */}
      <div className="text-center pt-10 px-4">

        <p className="text-sm font-semibold uppercase tracking-[3px] text-[#548B57] mb-2">
          Grow Healthy Plants
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#244B35]">
          Welcome to Gouri Shankar Nursery Fertilizers
        </h1>

        <p className="text-[#788579] mt-3">
          Give your plants the nourishment they deserve
        </p>

      </div>

      {/* Buttons */}
      <div className="flex justify-center items-center mt-5">

        <button
          onClick={() => setShowForm(true)}
          className="
            mt-4 m-3
            bg-[#286344]
            hover:bg-[#1F4D35]
            text-white font-semibold
            py-2 px-5
            rounded-lg
            shadow-md
            transition-all duration-300
          "
        >
          Add Fertilizer
        </button>

        <button
          className="
            mt-4 m-3
            bg-[#E8F1E5]
            hover:bg-[#DCEAD7]
            text-[#286344]
            border border-[#DCE8D9]
            font-semibold
            py-2 px-5
            rounded-lg
            transition-all duration-300
          "
        >
          Edit Fertilizer
        </button>

      </div>

      {/* Fertilizer Form */}
      {showForm && (
        <ProductForm
          type="fertilizer"
          addProduct={addFertilizer}
          setShowForm={setShowForm}
        />
      )}

      {/* Fertilizer Heading */}
      <div className="max-w-7xl mx-auto px-6 mt-10 mb-8">

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#548B57] mb-2">
              Discover Natural Nutrition
            </p>

            <h2 className="text-3xl font-bold text-[#244B35]">
              Our Fertilizers
            </h2>

            <p className="text-[#788579] mt-2">
              Find the right nutrition for your plants
            </p>
          </div>

          <span className="text-sm font-medium text-[#286344] bg-[#E8F1E5] px-4 py-2 rounded-full w-fit">
            Beautiful Green Collection
          </span>

        </div>

        <div className="h-[1px] bg-[#DCE8D9] mt-5"></div>

      </div>

      {/* Fertilizer Cards */}
      <div className="flex flex-wrap justify-center items-center">

        {fertilizerList.map((fertilizer) => (

          <div
            key={fertilizer.id}
            className="w-[280px] m-4"
          >

            {/* Fertilizer Card */}
            <div
              className="
                min-h-[420px]
                bg-white
                rounded-2xl
                shadow-xl
                hover:shadow-2xl
                flex flex-col
                overflow-hidden
                border border-[#E8EDE5]
                group
                transition-all duration-300
              "
            >

              {/* Fertilizer Image */}
              <div className="w-full h-64 overflow-hidden relative bg-[#F1F4ED]">

                <img
                  src={fertilizer.image}
                  alt={fertilizer.name}
                  className="
                    w-full h-full object-cover
                    transition-transform duration-700
                    group-hover:scale-110
                  "
                />

                <span className="
                  absolute top-3 left-3
                  bg-[#286344]
                  text-white
                  text-xs font-semibold
                  px-3 py-1
                  rounded-full
                ">
                  Fertilizer
                </span>

              </div>

              {/* Fertilizer Content */}
              <div className="p-4 flex flex-col flex-1">

                {/* Fertilizer Name */}
                <h2 className="text-xl font-semibold mt-2 text-gray-800">
                  {fertilizer.name}
                </h2>

                {/* Description */}
                <p className="text-gray-500 mt-3 leading-6">
                  {fertilizer.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mt-auto pt-5">

                  <p className="text-xl font-bold text-[#286344]">
                    ₹{fertilizer.price}
                  </p>

                  <Link
                    to="/payPage"
                    state={{ plant: fertilizer }}
                    className="
                      text-white
                      px-5 py-2
                      rounded-lg
                      font-semibold
                      shadow-md
                      bg-[#286344]
                      hover:bg-[#1F4D35]
                      transition-all duration-300
                      hover:scale-105
                      active:scale-95
                    "
                  >
                    Buy Now
                  </Link>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default FertilizerList;
