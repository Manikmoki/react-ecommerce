import React, { useState } from 'react'
import img9 from '../assets/image/co10.png'
import img5 from '../assets/image/co2.png'
import img2 from '../assets/image/co9.png'
import img3 from '../assets/image/co6.png'
import img4 from '../assets/image/co5.png'
import img6 from '../assets/image/co4.png'
import img1 from '../assets/image/co8.png'
import img8 from '../assets/image/co7.png'
import img7 from '../assets/image/co.png'
import Cards from './Cards'
export default function CardSlide() {
    const uses=[
          {id:1, title:'Mountain Peaks', img:img3, price:50},
          {id:2,  title:'Ocean Waves',img:img1, price:500},
          {id:3, title:'Forest Path', img:img2, price:50},
          {id:4,  title:'Ocean Waves',img:img5, price:500},
          {id:5, title:'Desert Dunes', img:img6, price:50},
          {id:6,  title:'Ocean Waves',img:img4, price:500},
          {id:7, title:'Mountain Peaks', img:img8, price:50},
          {id:8,  title:'Ocean Waves',img:img7, price:500},
        ]
  
  return (
    <>
        
     <div className="w-full overflow-x-auto  flex gap-4 ">

      <div  className='flex gap-2 p-5 shadow '>

        <div>
        <p className='text-3xl font-lora font-bold   '>Our Products</p>
       <Cards products={uses} CardClass="  w-[250px] h-[300px]  " Mainclass='flex' OverImg= 'absolute inset-0 w-full h-full opacity-0'  ImgClass='w-55 object-contain mb-15  '/>

    </div>
   
        </div>
       
      </div>


   
    </>
  )
}


