import React, { useState } from 'react'
// import './Contact.css'


export default function Contact() {
    const [color,setColor]=useState("#f4c0c9");
    console.log({color});
    
  return (
    <div className='mt-15 '>
        <div className='relative hidden lg:block'>
            <img src="src\assets\image\banner2.jpeg" className='w-full  object-contain ' />
        
        <div className='banner static xl:absolute xl:top-1/2 xl:z-50 xl:left-70  flex gap-5 bg-white mx-auto  max-w-4xl   shadow-lg mt-5'>
            <form className='w-full p-15'>
                <div className=' flex justify-between p-2'>
                     <p className='font-bold text-3xl font-serif '>Send Us Message</p>
                     <img src="src\assets\image\emails.svg" className='w-8'/>
                </div>
                <div className='flex gap-5 p-2 '>
                    <label className='flex flex-col w-full text-gray-300'>Your Name
                        <input className='border-b text-black outline-none mt-5'/>
                    </label>
                    <label className='flex flex-col w-full text-gray-300'>Email Address
                        <input className='border-b text-black outline-none mt-5'/>
                    </label>
                </div>
                 <div className='flex  gap-5 p-2'>
                    <label className='flex flex-col w-full text-gray-300 text-gray-300'>Phone
                        <input className='border-b text-black outline-none mt-5'/>
                    </label> 
                    <label className='flex flex-col w-full text-gray-300'> Company
                        <input className='border-b text-black outline-none mt-5'/>
                    </label>
                </div>
               <div className='flex flex-col p-2  '>
                <p className='text-gray-300'>Message</p>
                <div className='flex justify-between items-center'>
                    <textarea rows="2" className='border-b resize-none outline-none w-full'></textarea>
                <img src="src\assets\image\telegram.svg" className='w-10 mt-10 '></img>
                </div>
                
               </div>
            </form>
            <div className='w-full flex flex-col p-15  gap-2 bg-[url("src/assets/image/bg5.jpeg")] font-serif  justify-center '>
                <p className='font-bold  font-serif text-2xl'>Contact Information</p>
                <div className='flex gap-2  items-center '>
                    <img src="src\assets\image\locations.svg" className='w-7  '/>
                    <p className=''>No. 24, 2nd Street, Anna Nagar West, Chennai.   </p>
                </div>
                 <div className='flex gap-2 items-center'>
                    <img src="src\assets\image\phone.svg" className='w-11'/>
                    <p className='text-center'>9845679938 </p>
                </div>
                 <div className='flex gap-2   items-center'>
                    <img src="src\assets\image\message.svg" className='w-11  '/>
                    <p className=' '>Blossmshop@gmail.com</p>
                </div>
                
            </div>
        </div>
      </div>

       <div className=' block lg:hidden p-5 bg-[url("src\assets\image\banner2.jpeg")] '>
            
        <p className='font-serif font-bold  text-center text-6xl '>Contact US</p>
        <div className='  flex flex-col sm:flex-row  bg-white/20   max-w-xl mx-auto shadow-xl rounded-xl    overflow-hidden  mt-10'>

             <div style={{borderColor:color}} className='w-full md:w-[420px]    p-7 md:p-7
    bg-[#fff0e9]/10
    shadow-xl
    rounded-b-full
    md:rounded-b-none
    md:rounded-tr-[105px]
    md:rounded-br-[105px] border
  " md:border-r-8    border-r-8    md:border-l-0  border-l-8  border-[#ffc2c2]   transition md:hover:translate-y-0   hover:-translate-y-2  '>
             
                <p className='font-bold text-2xl font-serif '>Contact Information</p>
                <div className='flex gap-2  text-xs p-1'>
                    <img src="src\assets\image\locations.svg" className='w-5 '/>
                    <p className=' mt-'>No. 24, 2nd Street, Anna Nagar West, Chennai   </p>
                </div>
                 <div className='flex gap-2  text-xs p-1'>
                    <img src="src\assets\image\phone.svg" className='w-5'/>
                    <p className=''>9845679938 </p>
                </div>
                 <div className='flex gap-3  text-xs '>
                    <img src="src\assets\image\message.svg" className='w-5  '/>
                    <p className=' '>Blossmshop@gmail.com</p>
                </div>
            </div>

            <form className='w-full p-4 '>
                <div className=' flex justify-between items-center gap-2 '>
                     <p className='font-bold font-serif text-xl '>Send Us Message</p>
                     <img src="src\assets\image\emails.svg" className='w-5 '/>
                </div>
                <div className='flex gap-5 p-1 text-xs'>
                    <label className='flex flex-col w-1/3 text-gray-400 text-xs '>Your Name
                        <input className='border-b text-black outline-none '/>
                    </label>
                    <label className='flex flex-col w-1/3 text-gray-400 text-xs'>Email Address
                        <input className='border-b text-black outline-none '/>
                    </label>
                </div>
                 <div className='flex  gap-5 p-1 text-xs'>
                    <label className='flex flex-col w-1/3 text-gray-400 text-gray-300'>Phone
                        <input className='border-b text-black outline-none '/>
                    </label>
                    <label className='flex flex-col w-1/3 text-gray-400'> Company
                        <input className='border-b text-black outline-none '/>
                    </label>
                </div>
               <div className='flex flex-col p-1 text-xs '>
                <p className='text-gray-400'>Message</p>
                <div className='flex justify-between items-center'>
                    <textarea rows="2" className='border-b resize-none outline-none w-full'></textarea>
                <img src="src\assets\image\telegram.svg" className='w-5 mt-8 '></img>
                </div>
                
               </div>
            </form>
           
        </div>
      </div>
   
 
  {/* GOOGLE MAP */}
<div className="w-full mt-5 px-5">
  <iframe
    title="Tamil Nadu Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4010926.621664962!2d76.0438014!3d10.9463152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8e3d3a87f8bbd%3A0x5c3f4d06f2a9b6b9!2sTamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000"
    className="w-full h-80 rounded-lg border"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
    </div>
  )
}
