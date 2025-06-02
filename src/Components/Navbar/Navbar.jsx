import { useState } from "react";
import { FaUserAlt } from "react-icons/fa";
import { IoCart, IoSearchSharp, IoClose } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import productsData from "../../Components/MyData/ProductData";
import { useSelector } from "react-redux";

export default function Navbar() {
  const navigate = useNavigate();
  // State for UI controls
  const [showSearch, setShowSearch] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);

  // Login form state
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // State for search functionality
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term.length > 0) {
      const results = productsData.filter(
        (product) =>
          product.title.toLowerCase().includes(term.toLowerCase()) ||
          product.category.toLowerCase().includes(term.toLowerCase()) ||
          product.brand.toLowerCase().includes(term.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleProductSelect = (product) => {
    navigate(`/products-details/${product.id}`);
    setSearchTerm("");
    setSearchResults([]);
    setShowSearch(false);
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Here you would typically handle login logic
    console.log("Login submitted", loginData);
    // After successful login:
    setShowLoginForm(false);
    setShowUserDropdown(false);
  };

  return (
    <nav className="bg-gray-900 text-white p-4 flex items-center justify-between shadow-lg sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center mr-4">
        <Link to="/" className="text-xl font-bold">
          Tech Shop
        </Link>
      </div>

      {/* Search Container */}
      <div className="flex-1 max-w-xl mx-4 relative">
        {/* Search Bar - Shows on hover/click */}
        <div
          className={`transition-all duration-300 ${
            showSearch ? "opacity-100" : "opacity-0 w-0 overflow-hidden"
          }`}
        >
          <div className="flex items-center bg-gray-800 rounded-full px-4 py-2 border border-gray-700">
            <IoSearchSharp className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 bg-transparent border-none focus:outline-none text-white"
              value={searchTerm}
              onChange={handleSearchChange}
              autoFocus={showSearch}
            />
            {searchTerm && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSearchResults([]);
                }}
                className="text-gray-400 hover:text-white ml-2"
              >
                <IoClose />
              </button>
            )}
          </div>

          {/* Search Results Dropdown */}
          {searchTerm && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-gray-800 mt-1 rounded-b shadow-lg z-30 max-h-60 overflow-y-auto">
              {searchResults.map((product) => (
                <div
                  key={product.id}
                  className="p-3 hover:bg-gray-700 cursor-pointer flex items-center justify-between"
                  onClick={() => handleProductSelect(product)}
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-700 rounded mr-3 flex items-center justify-center">
                      {product.images && product.images[0] && (
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{product.title}</p>
                      <p className="text-sm text-gray-400">
                        ₹{product.finalPrice}
                      </p>
                    </div>
                  </div>
                  <button
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleProductSelect(product);
                    }}
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center space-x-6">
        {/* Search Icon - Shows when search bar is hidden */}
        {!showSearch && (
          <button
            className="text-xl hover:text-blue-400 cursor-pointer"
            onClick={() => {
              setShowSearch(true);
              setShowCart(false);
              setShowUserDropdown(false);
              setShowLoginForm(false);
            }}
            onMouseEnter={() => setShowSearch(true)}
          >
            <IoSearchSharp />
          </button>
        )}

        {/* Cart Icon */}
        <div className="relative">
          <button
            className="text-xl hover:text-blue-400 cursor-pointer"
            onClick={() => {
              navigate("/cart");
              setShowSearch(false);
              setShowUserDropdown(false);
              setShowLoginForm(false);
            }}
          >
            <IoCart />
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {useSelector((state) => state.cart.items.length)}
            </span>
          </button>
        </div>

        {/* User Icon */}
        <div className="relative">
          <button
            className="text-xl hover:text-blue-400 cursor-pointer"
            onClick={() => {
              setShowUserDropdown(!showUserDropdown);
              setShowSearch(false);
              setShowCart(false);
              setShowLoginForm(false);
            }}
          >
            <FaUserAlt />
          </button>

          {/* User Dropdown or Login Form */}
          {showUserDropdown && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-gray-800 rounded shadow-lg z-40 p-4">
              {showLoginForm ? (
                <form onSubmit={handleLoginSubmit}>
                  <h3 className="font-bold mb-4 text-center">Login</h3>
                  <div className="mb-3">
                    <label className="block text-sm mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={loginData.email}
                      onChange={handleLoginChange}
                      className="w-full bg-gray-700 rounded px-3 py-2 text-white"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm mb-1">Password</label>
                    <input
                      type="password"
                      name="password"
                      value={loginData.password}
                      onChange={handleLoginChange}
                      className="w-full bg-gray-700 rounded px-3 py-2 text-white"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded mb-2"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowLoginForm(false)}
                    className="w-full text-gray-300 hover:text-white text-sm"
                  >
                    Back
                  </button>
                </form>
              ) : (
                <>
                  <button
                    className="block w-full text-left px-4 py-2 hover:bg-gray-700 rounded"
                    onClick={() => navigate("/profile")}
                  >
                    Profile
                  </button>
                  <button
                    className="block w-full text-left px-4 py-2 hover:bg-gray-700 rounded"
                    onClick={() => navigate("/orders")}
                  >
                    Orders
                  </button>
                  <button
                    className="block w-full text-left px-4 py-2 hover:bg-gray-700 rounded"
                    onClick={() => setShowLoginForm(true)}
                  >
                    Login
                  </button>
                  <button className="block w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded mt-2">
                    Logout
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
