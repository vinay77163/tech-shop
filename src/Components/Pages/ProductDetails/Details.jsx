import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import productsData from "../../MyData/ProductData";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../Redux/cartSlice";
import Footer from "../../Footer/Footer";

const Details = () => {
  const [state, setState] = useState();

  const { id } = useParams();
  const location = useLocation();
  const dispatch = useDispatch();

  // Get product from location state or fall back to productsData
  const productFromState = location.state?.product;
  const productFromData = productsData.find((item) => item.id === parseInt(id));
  const product = productFromState || productFromData;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <p className="mt-2">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  // Enhanced product data with specifications, overview, and reviews
  const enhancedProduct = {
    ...product,
    specifications: product.specifications || [
      {
        category: "General",
        items: [
          { name: "Brand", value: product.brand },
          {
            name: "Model",
            value: product.title.split(" ").slice(0, 2).join(" "),
          },
          { name: "Color", value: "Black" },
          { name: "Warranty", value: "1 Year Manufacturer Warranty" },
        ],
      },
      {
        category: "Dimensions",
        items: [
          { name: "Height", value: "15.2 cm" },
          { name: "Width", value: "9.8 cm" },
          { name: "Depth", value: "0.8 cm" },
          { name: "Weight", value: "172 g" },
        ],
      },
      {
        category: "Display",
        items: [
          { name: "Screen Size", value: "6.1 inches" },
          { name: "Resolution", value: "2532 x 1170 pixels" },
          { name: "Technology", value: "Super Retina XDR OLED" },
        ],
      },
      {
        category: "Performance",
        items: [
          { name: "Processor", value: "A15 Bionic Chip" },
          { name: "RAM", value: "4 GB" },
          {
            name: "Storage",
            value: `${product.title.includes("128GB") ? "128GB" : "256GB"}`,
          },
        ],
      },
    ],
    overview:
      product.overview ||
      `The ${product.brand} ${product.title} delivers exceptional performance with its advanced features. Designed for users who demand both style and functionality, this product combines cutting-edge technology with elegant design. Perfect for everyday use, it offers long battery life, high-resolution display, and powerful processing capabilities.`,
    features: product.features || [
      "High-resolution OLED display",
      "Advanced multi-camera system",
      "Water and dust resistant (IP68)",
      "Face ID for secure authentication",
      "All-day battery life",
      "5G capable for faster downloads",
    ],
    reviews: product.reviews || [
      {
        author: "Rahul Sharma",
        date: "October 15, 2023",
        rating: 5,
        title: "Excellent product!",
        content:
          "I've been using this for a month now and it's been fantastic. The performance is smooth and the display is stunning. Battery life lasts me through the day with moderate use.",
        images: [],
      },
      {
        author: "Priya Patel",
        date: "September 28, 2023",
        rating: 4,
        title: "Great but could be better",
        content:
          "Overall a good product, but the camera could be better in low light conditions. The design is sleek and it's very lightweight compared to previous models.",
        images: [],
      },
      {
        author: "Amit Singh",
        date: "September 10, 2023",
        rating: 5,
        title: "Worth every penny",
        content:
          "Upgraded from my old device and the difference is night and day. The speed, display quality, and camera are all top-notch. Highly recommend!",
        images: [],
      },
    ],
    averageRating: product.averageRating || 4.5,
  };

  const [mainImage, setMainImage] = useState(enhancedProduct.images[0]);
  const [activeTab, setActiveTab] = useState("overview");
  const [darkMode, setDarkMode] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const cartItems = useSelector((state) => state.cart.items);
  const cartItem = cartItems.find((item) => item.id === enhancedProduct.id);

  useEffect(() => {
    // Check for dark mode preference
    const isDark = localStorage.getItem("darkMode") === "true";
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", newMode.toString());
  };

  // Calculate discount percentage
  const discount = Math.round(
    ((enhancedProduct.originalPrice - enhancedProduct.finalPrice) /
      enhancedProduct.originalPrice) *
      100
  );

  const handleAdd = () => {
    dispatch(addToCart({ ...enhancedProduct, quantity }));
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "specifications":
        return (
          <div className="mt-6 space-y-8">
            <h3 className="text-2xl font-bold mb-6">
              Technical Specifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {enhancedProduct.specifications.map((spec, index) => (
                <div key={index} className="space-y-4">
                  <h4 className="font-semibold text-xl border-b pb-2">
                    {spec.category}
                  </h4>
                  <ul className="space-y-4">
                    {spec.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex justify-between border-b border-gray-200 dark:border-gray-700 pb-3"
                      >
                        <span className="w-1/2 font-medium">{item.name}</span>
                        <span className="w-1/2 text-right">{item.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      case "reviews":
        return (
          <div className="mt-6 space-y-8">
            <h3 className="text-2xl font-bold mb-6">Customer Reviews</h3>
            {/* Review Summary */}
            <div
              className={`p-6 rounded-lg ${
                darkMode ? "bg-gray-800" : "bg-gray-50"
              }`}
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center gap-6">
                  <div className="text-4xl font-bold">
                    {enhancedProduct.averageRating}/5
                  </div>
                  <div>
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-6 h-6 ${
                            i < Math.floor(enhancedProduct.averageRating)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm">
                      Based on {enhancedProduct.reviews.length} reviews
                    </p>
                  </div>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium">
                  Write a Review
                </button>
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-8 max-h-[600px] overflow-y-auto pr-2">
              {enhancedProduct.reviews.map((review, index) => (
                <div
                  key={index}
                  className="border-b border-gray-200 dark:border-gray-700 pb-8"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <span className="font-medium text-xl">
                          {review.author.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-lg">{review.author}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {review.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-6 h-6 ${
                            i < review.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <h4 className="font-semibold text-xl mt-3">{review.title}</h4>
                  <p className="text-gray-600 dark:text-gray-300 mt-3 text-lg">
                    {review.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      default: // overview
        return (
          <div className="mt-6 space-y-8">
            <h3 className="text-2xl font-bold mb-6">Product Overview</h3>
            <div className="prose max-w-none dark:prose-invert text-lg leading-relaxed">
              <p>{enhancedProduct.overview}</p>
            </div>
            <div className="mt-8">
              <h4 className="font-semibold text-xl mb-4">Key Features</h4>
              <ul className="list-disc pl-6 space-y-3 text-lg">
                {enhancedProduct.features.map((feature, index) => (
                  <li key={index} className="pl-2">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"
      }`}
    >
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Dark mode toggle */}
        <div className="flex justify-end mb-4">
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-full ${
              darkMode
                ? "bg-gray-700 text-yellow-300"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {darkMode ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Product Images */}
          <div className="md:col-span-6">
            <div
              className={`rounded-xl overflow-hidden mb-4 aspect-square flex items-center justify-center p-4 ${
                darkMode ? "bg-gray-800" : "bg-gray-50"
              }`}
            >
              <img
                src={mainImage}
                alt={enhancedProduct.title}
                className="w-full h-full object-contain max-h-[500px]"
              />
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
              {enhancedProduct.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setMainImage(img)}
                  className={`aspect-square border rounded-lg overflow-hidden cursor-pointer transition-all ${
                    mainImage === img
                      ? "border-blue-500 ring-2 ring-blue-200"
                      : darkMode
                      ? "border-gray-700 hover:border-blue-400"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="md:col-span-6">
            <div className="mb-4">
              <span
                className={`text-sm font-medium ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {enhancedProduct.brand}
              </span>
              <h1
                className={`text-2xl sm:text-3xl font-bold mt-1 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {enhancedProduct.title}
              </h1>
              <p
                className={`mt-2 ${
                  darkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                {enhancedProduct.info}
              </p>
            </div>

            {/* Ratings */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < enhancedProduct.rateCount
                        ? "text-yellow-400"
                        : darkMode
                        ? "text-gray-600"
                        : "text-gray-300"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span
                className={`text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {enhancedProduct.ratings.toLocaleString()} ratings
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center gap-3">
                <span
                  className={`text-2xl sm:text-3xl font-bold ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  ₹{enhancedProduct.finalPrice.toLocaleString()}
                </span>
                {enhancedProduct.originalPrice && (
                  <>
                    <span
                      className={`text-lg ${
                        darkMode ? "text-gray-400" : "text-gray-500"
                      } line-through`}
                    >
                      ₹{enhancedProduct.originalPrice.toLocaleString()}
                    </span>
                    <span className="bg-green-100 text-green-800 text-sm font-medium px-2 py-0.5 rounded">
                      {discount}% off
                    </span>
                  </>
                )}
              </div>
              <p
                className={`text-sm mt-1 ${
                  darkMode ? "text-green-400" : "text-green-600"
                }`}
              >
                Inclusive of all taxes
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <div className="flex items-center gap-4">
                <span className="font-medium">Quantity:</span>
                <div className="flex items-center border rounded-lg overflow-hidden">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    className={`px-3 py-1 ${
                      darkMode
                        ? "bg-gray-700 hover:bg-gray-600"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="px-4 py-1">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    className={`px-3 py-1 ${
                      darkMode
                        ? "bg-gray-700 hover:bg-gray-600"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                    disabled={quantity >= 10}
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {enhancedProduct.stock > 10
                    ? "In stock"
                    : enhancedProduct.stock > 0
                    ? `Only ${enhancedProduct.stock} left!`
                    : "Out of stock"}
                </span>
              </div>
            </div>

            {/* Cart Status */}
            {cartItem && (
              <div
                className={`mb-4 p-3 rounded-lg ${
                  darkMode ? "bg-blue-900 bg-opacity-30" : "bg-blue-50"
                }`}
              >
                <p className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-blue-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>
                    {cartItem.quantity}{" "}
                    {cartItem.quantity > 1 ? "items" : "item"} in cart
                  </span>
                </p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={handleAdd}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
                  enhancedProduct.stock <= 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-900 text-white"
                }`}
                disabled={enhancedProduct.stock <= 0}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {enhancedProduct.stock <= 0 ? "Out of Stock" : "Add to Cart"}
              </button>
              <button
                className={`border ${
                  darkMode
                    ? "border-gray-700 hover:bg-gray-800 text-gray-200"
                    : "border-gray-300 hover:bg-gray-50 text-gray-700"
                } px-6 py-3 rounded-lg font-medium transition flex-1 flex items-center justify-center gap-2`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                Wishlist
              </button>
            </div>

            {/* Delivery Info */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3
                className={`text-lg font-medium ${
                  darkMode ? "text-white" : "text-gray-900"
                } mb-4`}
              >
                Delivery Options
              </h3>
              <div
                className={`flex items-start gap-3 p-4 rounded-lg ${
                  darkMode ? "bg-gray-800" : "bg-gray-50"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-6 w-6 mt-0.5 ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
                <div>
                  <p
                    className={`font-medium ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Free delivery on orders over ₹499
                  </p>
                  <p
                    className={`text-sm mt-1 ${
                      darkMode ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    Delivery expected by 3-5 business days
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="col-span-12">
          <div className="border-b border-gray-200 dark:border-gray-700 mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            <nav className="flex flex-wrap justify-between gap-4 sm:gap-6 overflow-x-auto">
              {[
                { id: "specifications", label: "Specifications" },
                { id: "overview", label: "Overview" },
                {
                  id: "reviews",
                  label: `Reviews (${enhancedProduct.reviews.length})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-200 min-w-[120px] ${
                    activeTab === tab.id
                      ? "bg-red-600 text-white shadow-md"
                      : "bg-black text-gray-600 hover:bg-red-800 dark:bg-gray-800 dark:text-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className={`${darkMode ? "text-gray-300" : "text-gray-700"}`}>
            {renderTabContent()}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Details;
