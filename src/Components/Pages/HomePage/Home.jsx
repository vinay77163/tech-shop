import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Sliders from "../../MyData/Slides";
import FeautureProducts from "../../Pages/FeauturePage/FeautureProducts";
import AllProducts from "../../Pages/AllProducts/AllProducts";
import { Link } from "react-router-dom";
import Services from "../../Pages/Sections/Services";
import Footer from "../../Footer/Footer";

const Home = () => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="w-full h-screen">
      <Slider {...settings}>
        {Sliders.map((slide, index) => (
          <div key={slide.id || index} className="w-full h-screen">
            <div className="w-full flex-shrink-0 h-full bg-gradient-to-r from-black to-gray-800">
              <div className="flex flex-col md:flex-row justify-center items-center h-full px-4 md:px-8 lg:px-16">
                <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-6xl">
                  {/* Left Text Content */}
                  <div className="text-white text-center md:text-left md:w-1/2 md:pr-8 order-2 md:order-1">
                    <h5 className="text-sm md:text-lg pb-1 font-bold">
                      {slide.title}
                    </h5>
                    <h1 className="text-2xl md:text-4xl font-bold pb-4">
                      {slide.description}
                    </h1>
                    <p className="text-xl md:text-2xl font-bold my-3">
                      ₹{slide.finalPrice}
                      <del className="text-gray-300 pl-2 font-bold">
                        ₹{slide.originalPrice}
                      </del>
                    </p>
                    <Link
                      to={`details/${slide.id}`}
                      className="inline-block bg-red-600 hover:bg-red-700 text-white px-4 py-2 md:px-6 md:py-2 rounded mt-4 transition-colors font-bold"
                    >
                      Shop Now
                    </Link>
                  </div>

                  {/* Right Image */}
                  <div className="w-full md:w-1/2 flex justify-center order-1 md:order-2 mt-8 mb-8 md:mb-0">
                    <img
                      src={slide.image}
                      alt={slide.text}
                      className="max-h-[40vh] md:max-h-[65vh] lg:max-h-[80vh] object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Other Sections */}
      <FeautureProducts />
      <AllProducts />
      <Services />
      <Footer />
    </div>
  );
};

export default Home;
