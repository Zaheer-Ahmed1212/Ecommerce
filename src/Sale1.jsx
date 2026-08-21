import React from "react";
import headphone from "./assets/home_files/headphone-M8ndZJ0u.png";

function Sale1() {
  return (
    <div className="mt-20 bg-red-500 text-white rounded-2xl px-6 py-10 lg:py-16">

      <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

        {/* Left Section */}
        <div className="text-center lg:text-left">
          <p className="text-sm sm:text-base font-medium">30% Off</p>

          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold mt-2 leading-tight">
            Fine Smile
          </h2>

          <p className="mt-3 text-sm sm:text-base">
            2nd July to 25th July
          </p>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <img
            src={headphone}
            alt="headphone"
            className="w-56 sm:w-72 md:w-96 lg:w-[440px] drop-shadow-xl"
          />
        </div>

        {/* Right Section */}
        <div className="text-center lg:text-left max-w-md">
          <p className="text-sm font-bold">Air Solo Bass</p>

          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold mt-2">
            Winter Sale
          </h2>

          <p className="text-sm sm:text-base mt-3 opacity-90">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea
          </p>

          <button className="mt-6 bg-white text-red-500 font-semibold py-2 px-5 rounded-3xl hover:bg-gray-200 transition">
            Explore Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default Sale1;