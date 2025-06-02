import React from "react";
import { FaShippingFast, FaShieldAlt, FaTags, FaCreditCard } from "react-icons/fa";

// ✅ servicesData ఈ ఫైలులోనే ఉందికాబట్టి, import చేయాల్సిన అవసరం లేదు
const servicesData = [
  {
    id: 1,
    icon: <FaShippingFast />,
    title: "Express Delivery",
    info: "Ships in 24 Hours",
  },
  {
    id: 2,
    icon: <FaShieldAlt />,
    title: "Brand Warranty",
    info: "100% Original products",
  },
  {
    id: 3,
    icon: <FaTags />,
    title: "Exciting Deals",
    info: "On all prepaid orders",
  },
  {
    id: 4,
    icon: <FaCreditCard />,
    title: "Secure Payments",
    info: "SSL / Secure certificate",
  },
];

const Services = () => {
  return (
    <div className="bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300 text-center border border-gray-700"
            >
              <div className="text-4xl text-red-600 mb-4 flex justify-center">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                {service.title}
              </h3>
              <p className="text-gray-300">{service.info}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
