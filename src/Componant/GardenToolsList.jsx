
import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductForm from "./ProductForm.jsx";
import axios from "axios";

function GardenToolsList() {

  const location = useLocation();

  const [showForm, setShowForm] = useState(
    location.state?.openForm || false
  );

  const [gardenToolsList, setGardenToolsList] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8062/product/gardenTools/all")
      .then((response) => {
        setGardenToolsList(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  function addGardenTool(newGardenTool) {
    setGardenToolsList((prevList) => [...prevList, newGardenTool]);
    setShowForm(false);
  }

  return (
    <div className="min-h-screen bg-[#F8F7F1] -mt-10 pb-16">

      {/* Title */}
      <div className="text-center pt-10 px-4">

        <p className="text-sm font-semibold uppercase tracking-[3px] text-[#548B57] mb-2">
          Make Gardening Easy
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#244B35]">
          Welcome to Gouri Shankar Nursery Garden Tools
        </h1>

        <p className="text-[#788579] mt-3">
          Everything you need to care for your beautiful garden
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
          Add Garden Tool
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
          Edit Garden Tool
        </button>

      </div>

      {/* Garden Tool Form */}
      {showForm && (
        <ProductForm
          type="gardenTools"
          addProduct={addGardenTool}
          setShowForm={setShowForm}
        />
      )}

      {/* Garden Tools Heading */}
      <div className="max-w-7xl mx-auto px-6 mt-10 mb-8">

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#548B57] mb-2">
              Explore Gardening Essentials
            </p>

            <h2 className="text-3xl font-bold text-[#244B35]">
              Our Garden Tools
            </h2>

            <p className="text-[#788579] mt-2">
              Choose the right tools for your gardening needs
            </p>
          </div>

          <span className="text-sm font-medium text-[#286344] bg-[#E8F1E5] px-4 py-2 rounded-full w-fit">
            Gardening Essentials
          </span>

        </div>

        <div className="h-[1px] bg-[#DCE8D9] mt-5"></div>

      </div>

      {/* Garden Tools Cards */}
      <div className="flex flex-wrap justify-center items-center">

        {gardenToolsList.map((tool) => (

          <div
            key={tool.id}
            className="w-[280px] m-4"
          >

            {/* Garden Tool Card */}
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

              {/* Image */}
              <div className="w-full h-64 overflow-hidden relative bg-[#F1F4ED]">

                <img
                  src={tool.image}
                  alt={tool.name}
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
                  Garden Tool
                </span>

              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-1">

                <h2 className="text-xl font-semibold mt-2 text-gray-800">
                  {tool.name}
                </h2>

                <p className="text-gray-500 mt-3 leading-6">
                  {tool.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mt-auto pt-5">

                  <p className="text-xl font-bold text-[#286344]">
                    ₹{tool.price}
                  </p>

                  <Link
                    to="/payPage"
                    state={{ plant: tool }}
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

export default GardenToolsList;
