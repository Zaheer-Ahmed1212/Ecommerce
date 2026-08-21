import React from "react";
import blog1 from "./assets/home_files/blog-1-5Dxe4tom.jpg";
import blog2 from "./assets/home_files/blog-2-zkQv0kmP.jpg";
import blog3 from "./assets/home_files/blog-3-VPuh2Z20.jpg";

function Blogs() {
  const posts = [
    {
      id: 1,
      img: blog1,
      author: "G. Mustafa",
      title: "How to choose perfect Smartwatch",
    },
    {
      id: 2,
      img: blog2,
      author: "Zaheer Ahmed",
      title: "How to choose perfect Gadgets",
    },
    {
      id: 3,
      img: blog3,
      author: "Chugh Watiyo",
      title: "How to choose perfect VR Headset",
    },
  ];

  return (
    <div className="mt-24 px-4 sm:px-6 lg:px-12 text-center">

      {/* Heading */}
      <h2 className="text-3xl font-bold">Recent News</h2>
      <p className="text-sm mt-3 opacity-70">Explore Our Blogs</p>

      {/* Cards */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {posts.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
          >
            {/* Image */}
            <img
              src={item.img}
              alt=""
              className="w-full h-48 sm:h-56 object-cover"
            />

            {/* Content */}
            <div className="p-4 text-left">
              <p className="text-xs text-gray-500">
                Jan 20, 2024 by {item.author}
              </p>

              <h2 className="text-lg font-bold mt-2">
                {item.title}
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Perspiciatis, tempore ad.
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Blogs;