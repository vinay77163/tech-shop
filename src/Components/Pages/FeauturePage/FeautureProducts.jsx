import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";
import productsData from "../../MyData/ProductData";

const Featured = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter featured products (you can adjust this logic)
  const featuredProducts = productsData.filter(
    (product) =>
      product.tag === "featured-product" || product.tag === "hero-product"
  );

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    centerMode: true,
    focusOnSelect: true,
    beforeChange: (current, next) => setCurrentIndex(next),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const handleProductClick = (product) => {
    navigate(`/products-details/${product.id}`, { state: { product } });
  };

  return (
    <div className="w-full bg-black py-8">
      <h1 className="text-3xl font-bold text-center text-white mb-4">
        Featured Products
      </h1>

      <div className="max-w-7xl mx-auto px-4">
        <Slider {...settings}>
          {featuredProducts.map((item, index) => {
            const isCenter = index === currentIndex;
            return (
              <div
                key={item.id}
                className={`transition-all duration-500 ease-in-out flex flex-col justify-center items-center py-6 px-2 ${
                  isCenter ? "scale-130 z-100" : "scale-90 opacity-80"
                }`}
                onClick={() => handleProductClick(item)}
              >
                <div className="w-full text-center cursor-pointer">
                  <h3 className="text-white text-sm font-medium mb-2 line-clamp-1">
                    {item.title}
                  </h3>

                  <div className="w-full flex justify-center items-center">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className={`max-h-[120px] object-contain mb-4 mt-4 transition-all duration-500 hover:scale-105 ${
                        isCenter ? "mx-auto" : ""
                      }`}
                    />
                  </div>

                  <div className="text-sm text-gray-300 flex justify-center gap-2">
                    <span className="text-white font-semibold">
                      ₹{item.finalPrice}
                    </span>
                    <del className="text-gray-500">₹{item.originalPrice}</del>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </div>
  );
};

export default Featured;
