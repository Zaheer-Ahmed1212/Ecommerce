// import React from 'react'
// import headphone from "./assets/home_files/headphone-M8ndZJ0u.png";

// function Hero() {
//   return (
//     <div className='w-[100%] h-screen mt-6 pt-25 px-15 bg-gray-300 rounded-2xl overflow-x-auto flex'>
//         <div className="hsec-1">
//           <h2 className='text-3xl font-semibold'>Beats solo</h2>
//         <h1 className='text-7xl font-bold mt-5 '>Wireless</h1>
//         <h2 className='text-9xl font-bold text-amber-50 sm:text-7xl mt-6 max-sm:text-7xl'>HEADPHONES</h2>
//         <button className='bg-red-500 text-amber-50 px-3.5 py-2 rounded-2xl mt-6'>Shop by Catagory</button>
       
//         </div>
//          <img src={headphone} className='absolute max-sm:w-85 sm:w-90 sm:left-55 sm:top-55 max-sm:left-55 max-sm:top-55 md:w-115 md:left-1/2 md:top-50 left-1/2 top-45 w-115 drop-shadow-2xl drop-shadow-gray-600' alt="" />
       
//     </div>
//   )
// }

// export default Hero
import React from "react";
import headphone from "./assets/home_files/headphone-M8ndZJ0u.png";

function Hero() {
  return (
    <div className="relative w-full min-h-screen mt-6 bg-gray-300 rounded-2xl overflow-hidden px-6 sm:px-10 lg:px-16 py-10 lg:py-20">

      <div className="flex flex-col lg:flex-row items-center justify-between">

        {/* Image - Top on Mobile */}
        <div className="order-1 lg:order-2 w-full flex justify-center relative">
          <img
            src={headphone}
            alt="Headphone"
            className="
              w-64
              sm:w-80
              md:w-96
              lg:w-[450px]
              xl:w-[520px]
              lg:absolute
              lg:-top-5
              lg:right-0
              drop-shadow-2xl
              drop-shadow-gray-700
            "
          />
        </div>

        {/* Text */}
        <div className="order-2 lg:order-1 w-full mt-10 lg:mt-0 text-center lg:text-left z-10">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Beats Solo
          </h2>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mt-4">
            Wireless
          </h1>

          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white leading-none mt-4">
            HEADPHONES
          </h2>

          <button className="mt-8 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-2xl transition">
            Shop by Category
          </button>
        </div>

      </div>

    </div>
  );
}

export default Hero;