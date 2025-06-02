import { useState } from "react";
import { Link } from "react-router-dom";
import productsData from "../../MyData/ProductData.js";

function AllProducts() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? productsData
      : productsData.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-black text-white min-h-screen">
      <h1 className="text-3xl font-bold text-center text-white  mb-4">
        Top Products
      </h1>

      {/* Filter Buttons */}
      <div className="flex gap-4 justify-center my-4 flex-wrap">
        {["All", "Headphones", "Earbuds", "Earphones", "Neckbands"].map(
          (cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded font-medium transition ${
                selectedCategory === cat
                  ? "bg-red-600 text-white"
                  : "bg-gray-700 text-white hover:bg-red-600"
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6">
        {filteredProducts.map((item, index) => (
          <div
            key={index}
            className="bg-gray-800 text-white shadow-md rounded-lg p-4 hover:shadow-xl transition duration-300"
          >
            {/* Image */}
            <Link to={`/details/${item.id}`}>
              <div className="flex justify-center items-center h-48 overflow-hidden bg-gray-800 rounded">
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="object-contain h-43 transition-transform duration-300 ease-in-out hover:scale-110"
                />
              </div>
            </Link>

            <hr className="border-gray-600 my-4" />

            {/* Title */}
            <Link to={`/details/${item.id}`}>
              <h1 className="text-xl font-semibold hover:underline">
                {item.title}
              </h1>
            </Link>

            {/* Info and Price */}
            <p className="text-gray-300 text-sm mt-2">{item.info}</p>
            <div className="mt-2 text-lg font-bold text-green-400">
              ₹{item.finalPrice}{" "}
              <del className="text-gray-500 text-sm">₹{item.originalPrice}</del>
            </div>

            {/* Buttons */}
            <div className="mt-4 flex justify-between items-center">
              <Link
                to={`/details/${item.id}`}
                className=" w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-center rounded"
                onClick={() => console.log("Add to Cart:", item.id)} // replace with your cart handler
              >
                Add To Cart
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Browse All Button */}
      <div className="flex justify-center pb-6">
        <Link
          to="/browserProducts"
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg shadow transition"
        >
          Browse All Products
        </Link>
      </div>
    </div>
  );
}

export default AllProducts;
