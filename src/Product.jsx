import React from 'react'
import headphone1 from "./assets/home_files/p-1-orOZMLhL.jpg";
import watch from "./assets/home_files/p-2-WFmhXsBS.jpg";
import headphone2 from "./assets/home_files/p-7-Hx9DVjif.jpg";
import headphone3 from "./assets/home_files/p-3-mnrhFOC6.jpg";
import headphone4 from "./assets/home_files/p-5-ExhDW6Bq.jpg";
import headphone5 from "./assets/home_files/p-9-o2p2J7tc.jpg";

function Product() {
    const products = [
        {
            id: 1,
            image: headphone1,
            title: "Boat Headphone",
            price: 120,
        },
        {
            id: 2,
            image: watch,
            title: "Rocky Mountain",
            price: 420,
        },
        {
            id: 3,
            image: headphone2,
            title: "Goggles",
            price: 320,
        },
        {
            id: 4,
            image: headphone1,
            title: "Printed",
            price: 220,
        },
        {
            id: 5,
            image: headphone3,
            title: "Boat Headphone",
            price: 120,
        },
        {
            id: 6,
            image: headphone4,
            title: "Rocky Mountain",
            price: 420,
        },
        {
            id: 7,
            image: headphone5,
            title: "Goggles",
            price: 320,
        },
        {
            id: 8,
            image: headphone3,
            title: "Printed",
            price: 220,
        },
    ];
    return (
        <div className='products flex flex-col mt-32 items-center justify-center '>
            <div className="heading flex flex-col items-center">
                <h2 className='text-3xl font-bold '>Our Products</h2>
                <p className='opacity-80'>Explore Our products</p>
            </div>
            <div className='products mt-20 flex justify-center gap-7 flex-wrap'>
              {
                products.map((pd)=>(
                    <div key={pd.id} className='rounded-2xl'>
                        <img src={pd.image} className='w-60 rounded-2xl ' alt="" />
                        <div className="title font-bold ">
                            {pd.title}
                        </div>
                        <div className="price mt-3 font-bold">
                            {
                                pd.price
                            }
                        </div>
                    </div>
                ))
              }
            </div>

        </div>
    )
}

export default Product