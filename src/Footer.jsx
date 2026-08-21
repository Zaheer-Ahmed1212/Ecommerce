import React from "react";
import { NavLink } from "react-router-dom";
import { FaLocationArrow } from "react-icons/fa6";
import { IoMdPhonePortrait } from "react-icons/io";
import { FaFacebookSquare, FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="mt-20 bg-gray-100 px-6 sm:px-10 lg:px-16 py-12">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-3xl text-red-500 font-bold tracking-widest">
            ESHOP
          </h2>

          <p className="text-sm opacity-75 mt-4 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui harum
            exercitationem id architecto.
          </p>

          <p className="mt-4 text-sm opacity-70">
            Made by Zaheer Ahmed Jokhio
          </p>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-red-500 text-white text-center py-2 px-4 rounded-2xl mt-4 hover:bg-red-600 transition"
          >
            Visit Our YouTube Channel
          </a>
        </div>

        {/* Import Links */}
        <div>
          <h2 className="text-xl font-bold">Import Links</h2>

          <div className="flex flex-col gap-3 mt-4 text-sm text-gray-600">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/">About</NavLink>
            <NavLink to="/">Contact</NavLink>
            <NavLink to="/">Blogs</NavLink>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold">Quick Links</h2>

          <div className="flex flex-col gap-3 mt-4 text-sm text-gray-600">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/">About</NavLink>
            <NavLink to="/">Contact</NavLink>
            <NavLink to="/">Blogs</NavLink>
          </div>
        </div>

        {/* Address */}
        <div>
          <h2 className="text-xl font-bold">Address</h2>

          <div className="flex flex-col gap-4 mt-4 text-sm text-gray-600">

            <span className="flex items-center gap-2">
              <FaLocationArrow />
              Malir, Karachi
            </span>

            <span className="flex items-center gap-2">
              <IoMdPhonePortrait className="text-lg" />
              0312-0000000
            </span>

          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-6 text-2xl">
            <FaFacebookSquare className="cursor-pointer hover:text-blue-600 transition" />
            <FaInstagram className="cursor-pointer hover:text-pink-500 transition" />
            <FaLinkedin className="cursor-pointer hover:text-blue-700 transition" />
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;