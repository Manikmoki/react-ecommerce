import React from 'react'
import Card from './HeroCard'
import img1 from '../assets/image/co.png'
import img2 from '../assets/image/ball.png'
import img3 from '../assets/image/co2.png'
import img4 from '../assets/image/co3.png'
import img5 from '../assets/image/style_border.svg'
export default function MultiCard() {
 const p = [
  { id: 1, img: img3, price: 50 },
  { id: 2, img: img1, price: 500 },
  { id: 3, img: img2, price: 400 },
  { id: 4, img: img4, price: 400 },


];
  return (
   <div className="relative overflow-hidden border border-gray-200 rounded-lg bg-white cursor-pointer hover:shadow-lg transition-shadow">
  
  {/* ✅ SVG background - absolute, full cover, 20% opacity */}
  <img 
    src={img5}  
    alt="svg"
    className="absolute inset-0 w-full h-full object-cover opacity-70 "
  />

  {/* ✅ Your card content - must be relative to show above bg */}
  <div className="relative z-10">
    {/* image */}
    <div className="relative">
      <img src={p.img} alt={p.name} className="w-full h-48 object-cover" />
      {p.badge && (
        <span className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {p.badge}
        </span>
      )}
    </div>

    {/* info */}
    <div className="p-3">
      <p className="font-bold mb-1">{p.name}</p>
      <p className="text-gray-500 text-sm">${p.price}</p>
    </div>
  </div>

</div>
  )
}
