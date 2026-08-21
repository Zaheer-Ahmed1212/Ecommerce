import React, { useState } from 'react'
import { MdCancel, MdOutlineCancel } from 'react-icons/md';

function Cart({show,setShow}) {
  return (
    <div className={`flex z-[100] flex-col items-center absolute left-1/3 top-1/20 justify-center gap-6 p-15 bg-red-500 w-80 rounded-2xl text-amber-50 ${show ? "block":"hidden"}  `}>
      <MdCancel onClick = {()=>setShow(false)} className={` text-4xl absolute left-[85%] bottom-[85%]`}/>
        <select name="" id="" className='border bg-amber-50 text-black border-gray-700 rounded-2xl px-6 py-2 '>
            <option value="wireless headphone" >Wireless Headphone</option>
            <option value="wireless headphone">Smart Watches</option>
            <option value="wireless headphone">Wireless Headphone</option>
        </select>
        <input type="text" placeholder='Enter your Country' className='border bg-amber-50 text-black border-gray-700 rounded-2xl px-5 py-2 ' id="" />
        <input type="text" placeholder='Enter your City' id="" className='border bg-amber-50 text-black border-gray-700 rounded-2xl px-6 py-2 ' />
        <button className='px-5 py-2 border rounded-2xl text-black bg-amber-50'>Add to cart</button>
    </div>
  )
}

export default Cart