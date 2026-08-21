import React from "react";
import { FaHeadphonesAlt, FaCarSide, FaCheckCircle, FaWallet } from "react-icons/fa";

export default function Services() {
  const services = [
    {
      id: 1,
      icon: <FaCarSide className="text-4xl sm:text-5xl text-red-500" />,
      title: "Free Shipping",
      desc: "Free shipping on all orders",
    },
    {
      id: 2,
      icon: <FaCheckCircle className="text-4xl sm:text-5xl text-red-500" />,
      title: "Safe Money",
      desc: "30 days money back",
    },
    {
      id: 3,
      icon: <FaWallet className="text-4xl sm:text-5xl text-red-500" />,
      title: "Secure Payment",
      desc: "All payments are secure",
    },
    {
      id: 4,
      icon: <FaHeadphonesAlt className="text-4xl sm:text-5xl text-red-500" />,
      title: "Online Support 24/7",
      desc: "Technical support 24/7",
    },
  ];

  return (
    <div className="mt-20 px-4 sm:px-6 lg:px-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {services.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left"
          >
            {/* Icon */}
            <div>{item.icon}</div>

            {/* Content */}
            <div>
              <h2 className="text-lg font-bold">{item.title}</h2>
              <p className="text-gray-500 text-sm sm:text-base">{item.desc}</p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}