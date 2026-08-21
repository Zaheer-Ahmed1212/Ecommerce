import React from "react";

import br1 from "./assets/home_files/br-1.png";
import br2 from "./assets/home_files/br-2.png";
import br3 from "./assets/home_files/br-3.png";
import br4 from "./assets/home_files/br-4.png";
import br5 from "./assets/home_files/br-5.png";

function Brands() {
  const brands = [br1, br2, br3, br4, br5];

  return (
    <div className="mt-20 bg-gray-300 py-10 px-6 sm:px-10 lg:px-16">

      <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-16 lg:gap-24">

        {brands.map((item, index) => (
          <img
            key={index}
            src={item}
            alt="brand"
            className="w-16 sm:w-20 lg:w-24 object-contain opacity-70 hover:opacity-100 transition"
          />
        ))}

      </div>

    </div>
  );
}

export default Brands;