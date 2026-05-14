import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useShop } from '../Context/ShopContext'
import img1 from '../assets/image/banner3.svg'
import img4 from '../assets/image/co5.png'
import img6 from '../assets/image/co4.png'
import img8 from '../assets/image/co7.png'
import img7 from '../assets/image/co.png'
import style6Top from '../assets/image/style_6_1.svg'
import style6Bottom from '../assets/image/style_6_2.svg'
import cafeImg from '../assets/image/white.jpeg'
import Cards from './Cards'

export default function HeroCard() {
  const { addToCart } = useShop()
  const navigate = useNavigate()

  const slides = [
    { id: 1, img: img7, title: "Mountain Peaks", price: 50 },
    { id: 2, img: img8, title: "Ocean Waves", price: 30 },
    { id: 3, img: img4, title: "Forest Path", price: 20 },
    { id: 4, img: img6, title: "Desert Dunes", price: 30 },
  ]

  const handleAddToCart = (slide) => {
    addToCart({ id: slide.id, name: slide.title, price: `$${slide.price}` })
    navigate('/cart')
  }

  return (
    <div className="relative w-full mt-5 overflow-hidden">

      {/* Hero Section */}
      <div className="relative w-full h-[500px]">

        {/* Background image */}
        <img src={cafeImg} alt="cafe" className="absolute inset-0 w-full h-full object-cover" />

        {/* overlay */}
        <div className="absolute inset-0 bg-[#faf8f5] opacity-70" />

        {/* ✅ Top SVG drip - backgroundImage needs dynamic url so kept as style, rest is Tailwind */}
        <div
          className="absolute top-0 left-0 w-full h-[100px] z-10 pointer-events-none bg-no-repeat brightness-0 invert"
          style={{ backgroundImage: `url(${style6Top})`, backgroundSize: '100% 100%' }}
        />

        {/* ✅ Bottom SVG drip */}
        <div
          className="absolute bottom-0 left-0 w-full h-[100px] z-10 pointer-events-none bg-no-repeat brightness-0 invert"
          style={{ backgroundImage: `url(${style6Bottom})`, backgroundSize: '100% 100%' }}
        />

        {/* Hero content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-10">
          <div className="border-2 border-white rounded-full p-4 mb-4">
            <img src="src/assets/coco.svg" className='w-15' />
          </div>
          <h1 className="text-black text-4xl font-bold font-kaushan mb-3">
            Welcome To Our Coco Shop
          </h1>
          <p className="text-black text-sm max-w-lg mb-6 leading-relaxed">
            "Sweetness delivered to your doorstep."
            "Fresh chocolates. Fast delivery. Happy moments."
            "Buy your favorite chocolates anytime, anywhere"
          </p>
          <button className="bg-yellow-400 text-gray-800 font-kaushan px-8 py-2  text-lg hover:bg-yellow-300 transition">
            Our Special Offer
          </button>
        </div>
      </div>

      {/* Cards Section */}
      <div className="relative">  {/* relative add பண்ணு */}
  <Cards 
    products={slides} 
    Mainclass="flex flex-wrap bg-[#f0caa5] py-4"  
    CardClass="w-[200px] overflow-hidden h-[220px] border border-black rounded-lg mt-5" 
    ImgClass='w-24 h-24 object-contain mb-25'
    OverImg= 'absolute inset-0 w-full h-full pointer-events-none opacity-10 object-fill'
  />
  
</div>
            
            
    </div>
  )
}

