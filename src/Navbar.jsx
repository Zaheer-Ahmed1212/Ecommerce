// import { NavLink } from "react-router-dom"
// import search from "./assets/search.png";
// import trolly from "./assets/home_files/trolly.png"
// import lightMode from "./assets/home_files/light-mode-button-X4OXHFfW.png";
// import darkMode from "./assets/home_files/dark-mode-button-85jBkhOs.png";
// import down from "./assets/home_files/down.png";
// import { useState } from "react";
// import { FaCartShopping } from "react-icons/fa6";
// import { CiSearch } from "react-icons/ci";
// function Navbar({show,setShow}) {
//     const [img, setImg] = useState(true)
//     const [theme, setTheme] = useState("light")

//   const themeChange = () => {
//     if (theme === "light") {
//         setTheme("dark");
//         document.body.classList.add("bg-gray-900");
//         document.body.classList.add("text-amber-50");
//     } else {
//         setTheme("light");
//        document.body.classList.remove("bg-gray-900");
//         document.body.classList.remove("text-amber-50");
//     }

//     setImg(!img);
// };  return (
//        <div className="navbar gap-5 flex justify-between items-center p-5 text-black dark:bg-gray-900 dark:text-white">
//             <div className="right-sec flex justify-center items-center gap-12 ">
//                 <div className="logo text-primary text-3xl text-red-500 font-semibold tracking-widest">ESHOP</div>
//                 <nav className="flex   gap-5 text-[18px] max-sm:hidden md:flex  text-gray-400 font-semibold">
//                     <NavLink   to="/">Home</NavLink>
//                     <NavLink to="/">Shop</NavLink>
//                     <NavLink to="/">About</NavLink>
//                     <NavLink to="/">Blog</NavLink>
//                     <NavLink to="/">
//                         <div className="main-link relative group">
//                             <div className="flex gap-2.5 items-center">
//                                 Quick Links <img src={down} className="h-2.5 transition-all duration-200 ease-in group-hover:rotate-180 mt-1.5" alt="" />
//                             </div>
//                             <div className="links group-hover:block bg-white dark:bg-gray-800 absolute top-8 left-0 w-70 rounded-2xl flex flex-col gap-2 hidden shadow-2xl p-2">
//                                 <h2 className="hover:bg-amber-100 rounded-2xl p-2">tranding-Products</h2>
//                                 <h2 className="hover:bg-amber-100 rounded-2xl p-2">Best Selling</h2>
//                                 <h2 className="hover:bg-amber-100 rounded-2xl p-2">Top Rated</h2>
//                             </div>

//                         </div>


//                     </NavLink>
//                 </nav>
//             </div>
//             <div className="icons flex gap-10 max-sm:gap-2">
//                 <div className="search-bar max-sm:hidden group flex items-center">
//                     <div className="search-icon flex items-center relative">

//                         <input
//                             type="text"
//                             placeholder="Search..."
//                             className={`w-0 opacity-0 group-hover:w-48 group-hover:opacity-100 transition-all ${theme==="dark"?"border-amber-50"&&"text-amber-50":"border-black"&&"text-black"} duration-300 ease-in-out border rounded-2xl px-3 py-1 outline-none`}
//                         />

//                       <CiSearch className={`$ text-2xl absolute right-1 ${theme==="dark"?"text-amber-50":"text-black"}`}/>

//                     </div>
//                 </div>
//                 <div className="trolly relative">
//                     <div className="no z-50 absolute bg-red-400 text-[12px] rounded-xl left-5 bottom-4 w-5 flex justify-center items-center text-white">4</div>
//                    <FaCartShopping onClick={()=>{setShow(true)}} className={`text-3xl  ${theme === "dark" ? "text-amber-50" : "text-black"}`}/>
//                 </div>
//                 <div className="theme w-16">
//                     <img
//                         src={img ? lightMode : darkMode}
//                         className="w-full cursor-pointer"
//                         onClick={themeChange}
//                         alt=""
//                     />
//                 </div>
//             </div>


//         </div>
//     )
// }
// export default Navbar
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { FaCartShopping, FaBars } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";

import lightMode from "./assets/home_files/light-mode-button-X4OXHFfW.png";
import darkMode from "./assets/home_files/dark-mode-button-85jBkhOs.png";
import down from "./assets/home_files/down.png";

function Navbar({ show, setShow }) {
  const [img, setImg] = useState(true);
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);

  const themeChange = () => {
    if (theme === "light") {
      setTheme("dark");
      document.body.classList.add("bg-gray-900", "text-white");
    } else {
      setTheme("light");
      document.body.classList.remove("bg-gray-900", "text-white");
    }

    setImg(!img);
  };

  return (
    <header className="w-full  sticky top-0 z-50 bg-white dark:bg-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-3xl font-bold tracking-widest text-red-500">
          ESHOP
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-gray-500 dark:text-gray-300 font-semibold">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/">Shop</NavLink>
          <NavLink to="/">About</NavLink>
          <NavLink to="/">Blog</NavLink>

          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-2">
              Quick Links
              <img
                src={down}
                alt=""
                className="w-3 transition duration-300 group-hover:rotate-180"
              />
            </div>

            <div className="hidden group-hover:flex absolute top-8 left-0 w-56 bg-white dark:bg-gray-800 shadow-xl rounded-xl flex-col p-2">
              <h2 className="hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-lg">
                Trending Products
              </h2>
              <h2 className="hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-lg">
                Best Selling
              </h2>
              <h2 className="hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-lg">
                Top Rated
              </h2>
            </div>
          </div>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Desktop Search */}
          <div className="hidden lg:flex relative group items-center">
            <input
              type="text"
              placeholder="Search..."
              className="w-0 group-hover:w-48 opacity-0 group-hover:opacity-100 transition-all duration-300 border rounded-full px-4 py-2 outline-none"
            />
            <CiSearch className="absolute right-3 text-2xl cursor-pointer" />
          </div>

          {/* Cart */}
          <div className="relative">
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex justify-center items-center">
              4
            </span>

            <FaCartShopping
              onClick={() => setShow(true)}
              className="text-2xl cursor-pointer"
            />
          </div>

          {/* Theme */}
          <img
            src={img ? lightMode : darkMode}
            alt=""
            onClick={themeChange}
            className="w-12 cursor-pointer"
          />

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="px-5 pb-5 bg-white dark:bg-gray-900 border-t dark:border-gray-700">

          {/* Search */}
          <div className="relative mt-5">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full border rounded-full px-4 py-2 pr-10 outline-none dark:bg-gray-800"
            />
            <CiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-xl" />
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-4 mt-6 font-medium">
            <NavLink onClick={() => setMenuOpen(false)} to="/">
              Home
            </NavLink>

            <NavLink onClick={() => setMenuOpen(false)} to="/">
              Shop
            </NavLink>

            <NavLink onClick={() => setMenuOpen(false)} to="/">
              About
            </NavLink>

            <NavLink onClick={() => setMenuOpen(false)} to="/">
              Blog
            </NavLink>

            <hr className="my-2" />

            <h3 className="font-semibold">Quick Links</h3>

            <NavLink onClick={() => setMenuOpen(false)} to="/">
              Trending Products
            </NavLink>

            <NavLink onClick={() => setMenuOpen(false)} to="/">
              Best Selling
            </NavLink>

            <NavLink onClick={() => setMenuOpen(false)} to="/">
              Top Rated
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;