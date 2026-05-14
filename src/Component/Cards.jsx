import React, { useState } from 'react'
import { useShop } from '../Context/ShopContext'
import {  useNavigate } from 'react-router-dom'
import img1 from '../assets/image/banner3.svg'

export default function Cards({products ,Mainclass='flex  ', OverImg= 'absolute inset-0 w-full h-full opacity-0',CardClass='w-[200px] h-[220px]  rounded-xl',ImgClass='w-24 h-24 object-contain mb-9'  }) {
     const { addToCart } = useShop()
    const navigate = useNavigate()
    const handleAddToCart = (slide) => {
    addToCart({ id: slide.id, name: slide.title, price: `$${slide.price}` })
    navigate('/cart')
  }

  return (
    <>
        <div  className={`${Mainclass} gap-5 items-center justify-center  `}>
  {products.map((product)=>
   

        <div key={product.id} className={` ${CardClass} border border-black justify-center  flex flex-col   items-center overflow-hidden hover:shadow-xl hover:bg-[#c2946f]/60 group relative`}>
          <img src={img1} className={`${OverImg}`} />
        <img src={product.img} className={`hover:rotate-y-160  transition ${ImgClass}`} />
            <div  className='absolute bottom-0 font-bold font-kaushan flex flex-col text-sm text-center'>
            <p> {product.title}</p> 
             <p> ${product.price}</p>
            </div>
     <div className="absolute bottom-0 text-sm  w-[135px] h-[35px] flex  justify-center items-center cursor-pointer bg-black border-2 border-white text-white 
                       group-hover:-translate-y-5 translate-y-25 transition">  
        <button onClick={handleAddToCart}>Add Cart</button>
        </div>
        
        </div>
  )}
        </div>
   
    </>
  )
}
