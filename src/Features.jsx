import React from "react";

import earpohone from "./assets/home_files/earphone-gTSt01f7.png";
import gadget from "./assets/home_files/watch-XuWGGfaq.png";
import laptop from "./assets/home_files/macbook-MZGIbM5F.png";
import gaming from "./assets/home_files/gaming--Uk6eZy1.png";
import human from "./assets/home_files/vr-4ibBMPK9.png";
import speaker from "./assets/home_files/speaker-X9yW-39F.png";

function Features() {
  return (
    <div className="mt-12 px-4 sm:px-6 lg:px-12">

      {/* FIRST ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Earphones */}
        <div className="relative bg-gray-900 rounded-2xl p-6 min-h-[260px] overflow-hidden">
          <h2 className="text-amber-50">Enjoy</h2>
          <h2 className="text-amber-50 text-2xl font-semibold mt-2">With</h2>
          <h2 className="text-amber-50 opacity-30 text-4xl sm:text-5xl font-bold">
            EarPhones
          </h2>

          <button className="bg-red-500 text-white rounded-2xl px-6 py-2 mt-4">
            Browse
          </button>

          <img
            src={earpohone}
            alt=""
            className="absolute right-0 top-2 w-36 sm:w-40 lg:w-52 rotate-12"
          />
        </div>

        {/* Gadget */}
        <div className="relative bg-yellow-400 rounded-2xl p-6 min-h-[260px] overflow-hidden">
          <h2 className="text-white">Enjoy</h2>
          <h2 className="text-white text-2xl font-semibold mt-2">With</h2>
          <h2 className="text-white opacity-70 text-4xl sm:text-5xl font-bold">
            Gadgets
          </h2>

          <button className="bg-white text-yellow-500 rounded-2xl px-6 py-2 mt-4">
            Browse
          </button>

          <img
            src={gadget}
            alt=""
            className="absolute right-2 top-4 w-28 sm:w-32 lg:w-40"
          />
        </div>

        {/* Laptop (big card) */}
        <div className="relative bg-red-500 rounded-2xl p-6 min-h-[260px] overflow-hidden lg:col-span-2">
          <h2 className="text-white">Enjoy</h2>
          <h2 className="text-white text-2xl font-semibold mt-2">With</h2>
          <h2 className="text-white opacity-30 text-4xl sm:text-5xl font-bold">
            Laptop
          </h2>

          <button className="bg-white text-red-500 rounded-2xl px-6 py-2 mt-4">
            Browse
          </button>

          <img
            src={laptop}
            alt=""
            className="absolute right-2 bottom-0 w-52 sm:w-60 lg:w-72"
          />
        </div>
      </div>

      {/* SECOND ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">

        {/* Gaming */}
        <div className="relative bg-gray-300 rounded-2xl p-6 min-h-[260px] overflow-hidden lg:col-span-2">
          <h2 className="text-white">Enjoy</h2>
          <h2 className="text-white text-2xl font-semibold mt-2">With</h2>
          <h2 className="text-white opacity-40 text-4xl sm:text-5xl font-bold">
            Gaming
          </h2>

          <button className="bg-red-500 text-white rounded-2xl px-6 py-2 mt-4">
            Browse
          </button>

          <img
            src={gaming}
            alt=""
            className="absolute right-2 bottom-0 w-52 sm:w-60 lg:w-72"
          />
        </div>

        {/* VR */}
        <div className="relative bg-green-400 rounded-2xl p-6 min-h-[260px] overflow-hidden">
          <h2 className="text-white">Enjoy</h2>
          <h2 className="text-white text-2xl font-semibold mt-2">With</h2>
          <h2 className="text-white opacity-70 text-4xl sm:text-5xl font-bold">
            VR
          </h2>

          <button className="bg-white text-green-500 rounded-2xl px-6 py-2 mt-4 z-10 relative">
            Browse
          </button>

          <img
            src={human}
            alt=""
            className="absolute right-0 bottom-0 w-40 sm:w-44 lg:w-56"
          />
        </div>

        {/* Speaker */}
        <div className="relative bg-blue-500 rounded-2xl p-6 min-h-[260px] overflow-hidden">
          <h2 className="text-white">Enjoy</h2>
          <h2 className="text-white text-2xl font-semibold mt-2">With</h2>
          <h2 className="text-white opacity-40 text-4xl sm:text-5xl font-bold">
            Speaker
          </h2>

          <button className="bg-white text-blue-500 rounded-2xl px-6 py-2 mt-4">
            Browse
          </button>

          <img
            src={speaker}
            alt=""
            className="absolute right-2 bottom-2 w-32 sm:w-36 lg:w-44"
          />
        </div>
      </div>
    </div>
  );
}

export default Features;