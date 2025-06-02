import React, { useState } from "react";
import productsData from "../../MyData/ProductData";
import { useNavigate } from "react-router-dom";
import Footer from "../../Footer/Footer";

export default function BrowseAllProducts() {
  const navigate = useNavigate();

  const [selectedBrand, setSelectedBrand] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [maxPrice, setMaxPrice] = useState(9292);
  const [sortOption, setSortOption] = useState("Latest");

  const brands = ["JBL", "boAt", "Sony"];
  const categories = ["Headphones", "Earbuds", "Earphones", "Neckbands"];

  const toggleFilter = (value, setter, current) => {
    if (current.includes(value)) {
      setter(current.filter((item) => item !== value));
    } else {
      setter([...current, value]);
    }
  };

  let filtered = productsData
    .filter(
      (p) => selectedBrand.length === 0 || selectedBrand.includes(p.brand)
    )
    .filter(
      (p) =>
        selectedCategory.length === 0 || selectedCategory.includes(p.category)
    )
    .filter((p) => p.finalPrice <= maxPrice);

  switch (sortOption) {
    case "PriceLow":
      filtered.sort((a, b) => a.finalPrice - b.finalPrice);
      break;
    case "PriceHigh":
      filtered.sort((a, b) => b.finalPrice - a.finalPrice);
      break;
    case "TopRated":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case "Featured":
      filtered.sort((a, b) => b.featured - a.featured);
      break;
    default:
      break;
  }

  return (
    <>
      <div className="flex flex-row min-h-screen bg-blue-800 text-white ">
        {/* Sidebar */}
        <aside className="sticky top-0 h-screen w-1/3 sm:w-1/4 md:w-64 bg-gray-900 p-4 sm:p-6 border-r border-gray-800 ">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Sort By</h2>
          <div className="space-y-2 mb-6">
            {[
              { label: "Latest", value: "Latest" },
              { label: "Featured", value: "Featured" },
              { label: "Top Rated", value: "TopRated" },
              { label: "Price (Lowest First)", value: "PriceLow" },
              { label: "Price (Highest First)", value: "PriceHigh" },
            ].map((option) => (
              <label key={option.value} className="flex items-center text-sm">
                <input
                  type="radio"
                  name="sort"
                  value={option.value}
                  checked={sortOption === option.value}
                  onChange={() => setSortOption(option.value)}
                  className="mr-2 accent-red-500"
                />
                {option.label}
              </label>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-red-500 mb-2">Filter By</h2>

          <div className="mb-4">
            <h3 className="font-semibold text-white">Brands</h3>
            <div className="space-y-1 mt-2">
              {brands.map((brand) => (
                <label key={brand} className="flex items-center text-sm">
                  <input
                    type="checkbox"
                    value={brand}
                    checked={selectedBrand.includes(brand)}
                    onChange={() =>
                      toggleFilter(brand, setSelectedBrand, selectedBrand)
                    }
                    className="mr-2 accent-red-500"
                  />
                  {brand}
                </label>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-white">Category</h3>
            <div className="space-y-1 mt-2">
              {categories.map((cat) => (
                <label key={cat} className="flex items-center text-sm">
                  <input
                    type="checkbox"
                    value={cat}
                    checked={selectedCategory.includes(cat)}
                    onChange={() =>
                      toggleFilter(cat, setSelectedCategory, selectedCategory)
                    }
                    className="mr-2 accent-red-500"
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-1">
              Price (up to ₹{maxPrice})
            </h3>
            <input
              type="range"
              min="0"
              max="9292"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-red-500"
            />
          </div>
        </aside>

        {/* Product Grid */}
        <main className="w-2/3 sm:w-3/4 flex-1 p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="bg-blue-900 rounded-lg shadow hover:shadow-xl p-4 cursor-pointer transition duration-300"
              onClick={() => navigate(`/products-details/${product.id}`)}
            >
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-48 object-contain mb-3 rounded transition-transform duration-300 ease-in-out hover:scale-110"
              />
              <h3 className="font-bold text-white text-lg">{product.title}</h3>
              <div className="text-green-400 font-semibold mt-1">
                ₹{product.finalPrice}{" "}
                <span className="text-gray-400 text-sm line-through ml-2">
                  ₹{product.originalPrice}
                </span>
              </div>
              <button className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">
                Add to Cart
              </button>
            </div>
          ))}
        </main>
      </div>
      <Footer />
    </>
  );
}
