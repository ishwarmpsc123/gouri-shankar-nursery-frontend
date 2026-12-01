
import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductForm from "./ProductForm.jsx";
import axios from "axios";

function ProductList() {

  const location = useLocation();

  const [showForm, setShowForm] = useState(
    location.state?.openForm || false
  );

  const [productList, setProductList] = useState([]);

  // Get All Plants
  function getPlants() {
    axios.get("http://localhost:8062/product/plant/all")
      .then((response) => {
        setProductList(response.data);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }

  useEffect(() => {
    getPlants();
  }, []);

  // Refresh Product List After Submit
  function addProduct() {
    getPlants();
    setShowForm(false);
  }

  return (
    <div className="min-h-screen bg-[#F8F7F1] -mt-10 pb-16">

      {/* Header */}
      <div className="text-center pt-12 px-4">

        <h1 className="text-3xl md:text-4xl font-bold text-[#244B35] tracking-wide">
          Welcome to Gouri Shankar Nursery
        </h1>

        <p className="text-[#667568] mt-3 text-sm md:text-base">
          Bring Nature Home – Explore Our Beautiful Plants
        </p>

      </div>

      {/* Action Buttons */}
      <div className="flex justify-center items-center gap-4 mt-8">

        <button
          onClick={() => setShowForm(true)}
          className="bg-[#286344] hover:bg-[#1F4D35] text-white font-semibold px-6 py-3 rounded-lg shadow-md transition duration-300 hover:-translate-y-1"
        >
          + Add Plant
        </button>

        <button
          className="bg-[#E8F1E5] hover:bg-[#DCEAD7] text-[#286344] border border-[#DCE8D9] font-semibold px-6 py-3 rounded-lg shadow-sm transition duration-300 hover:-translate-y-1"
        >
          Edit Plant
        </button>

      </div>

      {/* Product Form */}
      {showForm && (
        <ProductForm
          type="plant"
          addProduct={addProduct}
          setShowForm={setShowForm}
        />
      )}

      {/* Section Heading */}
      <div className="max-w-7xl mx-auto px-5 mt-14 mb-7">

        <div className="flex items-center justify-between flex-wrap gap-3">

          <div>
            <p className="text-sm font-semibold tracking-[3px] uppercase text-[#548B57] mb-2">
              Discover Nature
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-[#244B35]">
              Our Plants
            </h2>

            <p className="text-sm text-[#788579] mt-2">
              Bring freshness and greenery into your home
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[#286344] bg-[#E8F1E5] px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#286344]"></span>
            <span className="text-sm font-semibold">
              Beautiful Green Collection
            </span>
          </div>

        </div>

        <div className="w-full h-[1px] bg-[#DCE8D9] mt-5"></div>

      </div>

      {/* Product Cards Grid */}
      <div className="max-w-7xl mx-auto px-5">

        {productList.length === 0 ? (

          <p className="text-center text-[#667568] py-16 text-lg">
            No plants available yet.
          </p>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

            {productList.map((plant) => (

              <div
                key={plant.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
              >

                {/* Product Image */}
                <div className="relative h-64 overflow-hidden bg-gray-100">

                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Plant Label */}
                  <span className="absolute top-3 left-3 bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                    Plant
                  </span>

                </div>

                {/* Product Details */}
                <div className="p-5 flex flex-col flex-1">

                  {/* Product Name */}
                  <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
                    {plant.name}
                  </h2>

                  {/* Product Description */}
                  <p className="text-gray-600 text-sm leading-6 line-clamp-3">
                    {plant.tipInfo || plant.description || "Beautiful plant to decorate your home and garden."}
                  </p>

                  {/* Price and Buy Button */}
                  <div className="flex items-center justify-between mt-auto pt-5">

                    <div>
                      <p className="text-xs text-gray-500">
                        Price
                      </p>

                      <p className="text-2xl font-bold text-green-700">
                        ₹{plant.price}
                      </p>
                    </div>

                    <Link
                      to="/payPage"
                      state={{ plant: plant }}
                      className="bg-[#351052] hover:bg-green-600 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      Buy Now
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default ProductList;
