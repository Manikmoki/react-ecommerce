import React from 'react';
 import img9 from '../assets/image/co10.png'
import img5 from '../assets/image/co2.png'
import img2 from '../assets/image/co9.png'
import img3 from '../assets/image/co6.png'
import img4 from '../assets/image/co5.png'
import img6 from '../assets/image/co4.png'
import img1 from '../assets/image/co8.png'
import img8 from '../assets/image/co7.png'
import img7 from '../assets/image/co.png'

import Hero from '../Component/Hero';
import  HeroCard from '../Component/HeroCard';
import Cards from '../Component/Cards'
import CardSlide from '../Component/CardSlide';
import MultiCard from '../Component/MultiCard';
import ArrowSlider from '../Component/ArrowSlider';
// import Slider from '../components/Slider';

export default function Home() {

//   const products = [
//   {id:1, title:'Mountain Peaks', img:img3, price:50},
//   {id:2,  title:'Ocean Waves',img:img1, price:500},
// ]
  return (
    <div className="p-4 space-y-4">
      <Hero />
      <CardSlide  />
      {/* <Cards products={products}/> */}
       <HeroCard />
      <ArrowSlider/>
     
      
    </div>
  );
}
