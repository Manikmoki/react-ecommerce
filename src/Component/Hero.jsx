import React from 'react'
import img1 from '../assets/image/coco1.png'
import img2 from '../assets/image/ball.png'
import img3 from '../assets/image/co2.png'
import img4 from '../assets/image/gift2.png'
export default function Hero() {
  return (
    <div className=''>
    <div  className='bg-[url("src/assets/image/bg4.jpeg")]  bg-cover  bg-no-repeat w-full max-w-6xl mx-auto     mt-5     lg:p-25' >
           
      <div className='grid grid-cols-1 md:grid-cols-3 items-center max-w-6xl md:p-5 border-2 shadow-2xl border-black  md:bg-[url("src/assets/image/g.jpeg")]  rounded-2xl bg-no-repeat gap-5 ' >
    <div className='flex md:flex-col md:gap-0 justify-between  '>
        <img  style={{ animationDuration: '5s' }}  src={img2} className=' w-34 md:w-34  animate- object-contain hover:scale-110'/>
             <img src={img3} className='w-35 max-w-35 object-contain hover:scale-110'/>
      </div>
      <div className='flex flex-col items-center justify-center relative'>
         <p className='lg:text-3xl font-bold  text-3xl font-serif'>Coco <span className='font-serif '>Shop</span></p>
       
             <p className='lg:text-base  text-[#39142]text-sm text-center max-w-lg font-kaushan '>“Sweetness delivered to your doorstep.”

“Fresh chocolates. Fast delivery. Happy moments.”

“Buy your favorite chocolates anytime, anywhere.”</p>
     {/* <img src={img4}className=' hidden lg:block w-20'/> */}
      </div>
      <div className=''>
        <img src={img1} className='w-[250px] md:w-[300px] hover:scale-110'/>
      </div>
      </div>
    </div>
    </div>
  )
}
