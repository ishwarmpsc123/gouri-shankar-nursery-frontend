
import axios from "axios";
import { useState } from "react";
import { PRODUCT_API } from "../api.js";

function ProductForm({ setShowForm, addProduct, type }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [product, setProduct] = useState("");
  const [category, setCategory] = useState("");
  const [dcategory, setDcategory] = useState("");
  const [stock, setStock] = useState("");
  const [tipInfo, setTipInfo] = useState("");

  const [showCategory, setShowCategory] = useState(false);
  const [activeCategory, setActiveCategory] = useState("");

  const productTypes = [
    { label: "Plants", value: "plant" },
    { label: "Seeds", value: "seed" },
    { label: "Pots", value: "pot" },
    { label: "Fertilizer", value: "fertilizer" },
    { label: "Garden Tools", value: "gardenTools" },
    { label: "Pest Control", value: "pestControl" }
  ];

  const categoryOptions = {
    Plants: [
      "Indoor Plants",
      "Outdoor Plants",
      "Flowering Plants",
      "Air Purifying Plants",
      "Succulents & Cactus",
      "Medicinal Plants"
    ],
    Seeds: [
      "Vegetable Seeds",
      "Flower Seeds",
      "Fruit Seeds",
      "Herb Seeds",
      "Organic Seeds"
    ],
    Gardening: [
      "Gardening Tools",
      "Watering Equipment",
      "Garden Care",
      "Garden Decorations"
    ],
    Bulbs: [
      "Flower Bulbs",
      "Vegetable Bulbs",
      "Seasonal Bulbs"
    ],
    Planters: [
      "Plastic Pots",
      "Ceramic Pots",
      "Hanging Pots",
      "Decorative Pots",
      "Grow Bags"
    ],
    "Soil & Fertilizer": [
      "Potting Soil",
      "Vermicompost",
      "Cocopeat",
      "Organic Fertilizer",
      "Neem Cake",
      "Plant Growth Booster"
    ],
    Gifts: [
      "Plant Gifts",
      "Gift Combos",
      "Indoor Plant Gifts"
    ],
    Pebbles: [
      "White Pebbles",
      "Colored Pebbles",
      "Decorative Stones"
    ],
    Accessories: [
      "Gardening Tools",
      "Watering Cans",
      "Plant Stands",
      "Sprayers",
      "Garden Gloves"
    ],
    "Corporate Gifting": [
      "Office Plants",
      "Bulk Plant Orders",
      "Customized Plant Gifts"
    ]
  };

  function handleMainCategory(item) {
    setCategory(item);
    setDcategory("");
    setActiveCategory(item);
  }

  function handleSubCategory(item) {
    setDcategory(item);
    setShowCategory(false);
  }

  function resetForm() {
    setName("");
    setDescription("");
    setImage("");
    setPrice("");
    setDiscount("");
    setProduct("");
    setCategory("");
    setDcategory("");
    setStock("");
    setTipInfo("");
    setShowCategory(false);
    setActiveCategory("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!product || !category || !dcategory) {
      alert("Please select Product Type, Category and Subcategory");
      return;
    }

    const newProduct = {
      name,
      description,
      image,
      price,
      discount,
      product,
      category,
      dcategory,
      stock,
      tipInfo
    };

    const apiUrl =
      product === "seed"
        ? `${PRODUCT_API}/seeds/add`
        : `${PRODUCT_API}/product/addProduct`;

    try {
      const response = await axios.post(apiUrl, newProduct);

      console.log("Saved Successfully:", response.data);
      console.log("Submitted Data:", newProduct);

      addProduct(newProduct);

      resetForm();
      setShowForm(false);

    } catch (error) {
      console.log("Error:", error.message);
      console.log("Status:", error.response?.status);
      console.log("Response:", error.response?.data);

      alert("Product save failed. Please check console.");
    }
  }

  return (
    <div className="w-full min-w-0 px-2 sm:px-4">

      <form
        onSubmit={handleSubmit}
        className="
          border
          w-full
          max-w-[650px]
          mx-auto
          my-4
          sm:my-8
          p-3
          min-[380px]:p-4
          sm:p-6
          md:p-7
          rounded-xl
          shadow-lg
          bg-white
        "
      >

        <h2 className="text-lg sm:text-xl font-bold mb-5 text-green-800">
          Add {type === "seed" ? "Seed" : "Product"}
        </h2>

        {/* Name */}
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Name
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Name"
          required
          className="
            border rounded-lg px-3 py-2
            w-full mb-4
            text-sm sm:text-base
            focus:outline-none focus:ring-2 focus:ring-green-400
          "
        />

        {/* Description */}
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Description
        </label>

        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter Description"
          required
          className="
            border rounded-lg px-3 py-2
            w-full mb-4
            text-sm sm:text-base
            focus:outline-none focus:ring-2 focus:ring-green-400
          "
        />

        {/* Image */}
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Image URL
        </label>

        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Enter Image URL"
          required
          className="
            border rounded-lg px-3 py-2
            w-full mb-4
            text-sm sm:text-base
            focus:outline-none focus:ring-2 focus:ring-green-400
          "
        />

        {/* Price */}
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Price
        </label>

        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter Price"
          required
          min="0"
          className="
            border rounded-lg px-3 py-2
            w-full mb-4
            text-sm sm:text-base
            focus:outline-none focus:ring-2 focus:ring-green-400
          "
        />

        {/* Discount */}
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Discount
        </label>

        <input
          type="text"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          placeholder="Enter Discount"
          required
          className="
            border rounded-lg px-3 py-2
            w-full mb-4
            text-sm sm:text-base
            focus:outline-none focus:ring-2 focus:ring-green-400
          "
        />

        {/* Product Type Dropdown */}
        <div className="mb-4">

          <label className="block text-gray-700 text-sm font-bold mb-2">
            Product Type
          </label>

          <div className="relative">

            <select
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              required
              className="
                appearance-none
                border border-gray-300
                rounded-lg
                px-3 py-3 pr-10
                w-full
                bg-gradient-to-r from-green-50 to-white
                text-gray-700
                text-sm sm:text-base
                font-medium
                cursor-pointer
                shadow-sm
                hover:border-green-500
                focus:outline-none
                focus:ring-2 focus:ring-green-400
              "
            >
              <option value="">Select Product Type</option>

              {productTypes.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            <div className="
              absolute inset-y-0 right-0
              flex items-center px-3
              pointer-events-none text-green-700
            ">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </div>

          </div>
        </div>

        {/* Category Mega Dropdown */}
        <div className="relative mb-4">

          <label className="block text-gray-700 text-sm font-bold mb-2">
            Category
          </label>

          <button
            type="button"
            onClick={() => setShowCategory(!showCategory)}
            className="
              border border-gray-300
              rounded-lg px-3 py-3
              w-full
              text-left
              bg-white
              flex justify-between items-center
              gap-2
              shadow-sm
              hover:border-green-500
              focus:outline-none focus:ring-2 focus:ring-green-400
            "
          >

            <span className={`
              min-w-0 truncate text-sm sm:text-base
              ${category ? "text-gray-800" : "text-gray-400"}
            `}>
              {category
                ? `${category}${dcategory ? " - " + dcategory : ""}`
                : "Select Category"}
            </span>

            <svg
              className={`w-5 h-5 shrink-0 text-green-700 transition-transform duration-200 ${
                showCategory ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m6 9 6 6 6-6"
              />
            </svg>

          </button>

          {showCategory && (

            <div className="
              absolute
              left-0
              top-full
              mt-1
              w-full
              sm:w-[650px]
              max-w-[calc(100vw-32px)]
              bg-white
              border
              rounded-lg
              shadow-xl
              z-50
              flex
              overflow-hidden
            ">

              {/* Main Categories */}
              <div className="
                w-1/2
                min-w-0
                bg-gray-50
                border-r
                max-h-64
                sm:max-h-72
                overflow-y-auto
              ">

                {Object.keys(categoryOptions).map((item) => (

                  <div
                    key={item}
                    onMouseEnter={() => setActiveCategory(item)}
                    onClick={() => handleMainCategory(item)}
                    className={`
                      px-2
                      sm:px-4
                      py-3
                      cursor-pointer
                      flex
                      justify-between
                      items-center
                      gap-1
                      text-[10px]
                      min-[380px]:text-xs
                      sm:text-sm
                      break-words
                      ${
                        activeCategory === item
                          ? "bg-green-100 text-green-800 font-semibold"
                          : "hover:bg-gray-100"
                      }
                    `}
                  >

                    <span className="min-w-0">
                      {item}
                    </span>

                    <span className="shrink-0">›</span>

                  </div>

                ))}

              </div>

              {/* Subcategories */}
              <div className="
                w-1/2
                min-w-0
                bg-white
                max-h-64
                sm:max-h-72
                overflow-y-auto
                p-1
                sm:p-2
              ">

                <h3 className="
                  font-bold
                  text-green-700
                  px-2
                  sm:px-3
                  py-2
                  border-b
                  text-xs
                  sm:text-sm
                  break-words
                ">
                  {activeCategory || "Select Category"}
                </h3>

                {(categoryOptions[activeCategory] || []).map((item) => (

                  <div
                    key={item}
                    onClick={() => {
                      setCategory(activeCategory);
                      handleSubCategory(item);
                    }}
                    className={`
                      px-2
                      sm:px-3
                      py-3
                      text-[10px]
                      min-[380px]:text-xs
                      sm:text-sm
                      cursor-pointer
                      rounded-md
                      break-words
                      hover:bg-green-100
                      ${
                        category === activeCategory && dcategory === item
                          ? "bg-green-100 text-green-800 font-semibold"
                          : ""
                      }
                    `}
                  >
                    {item}
                  </div>

                ))}

              </div>

            </div>

          )}

        </div>

        {/* Stock */}
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Stock
        </label>

        <input
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          placeholder="Enter Stock Quantity"
          required
          min="0"
          className="
            border rounded-lg px-3 py-2
            w-full mb-4
            text-sm sm:text-base
            focus:outline-none focus:ring-2 focus:ring-green-400
          "
        />

        {/* Tip Information */}
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Tip Information
        </label>

        <textarea
          value={tipInfo}
          onChange={(e) => setTipInfo(e.target.value)}
          placeholder="Enter Plant Care Tips"
          rows="3"
          className="
            border rounded-lg px-3 py-2
            w-full mb-4
            text-sm sm:text-base
            resize-y
            focus:outline-none focus:ring-2 focus:ring-green-400
          "
        />

        {/* Buttons */}
        <div className="flex flex-col min-[380px]:flex-row gap-3">

          <button
            type="submit"
            className="
              w-full min-[380px]:w-auto
              bg-green-600 hover:bg-green-700
              text-white font-semibold
              px-6 py-3
              rounded-lg
              transition
            "
          >
            Submit
          </button>

          <button
            onClick={() => setShowForm(false)}
            type="button"
            className="
              w-full min-[380px]:w-auto
              bg-red-600 hover:bg-red-700
              text-white font-semibold
              px-6 py-3
              rounded-lg
              transition
            "
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default ProductForm;
