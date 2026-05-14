import { useState } from "react";
import img4 from '../assets/image/co5.png'
import img6 from '../assets/image/co4.png'
import img1 from '../assets/image/co8.png'
import img8 from '../assets/image/co7.png'
import img7 from '../assets/image/co.png'

const slides = [
  {
    id: 1,
    img:img4,
    title: "Mountain Peaks",
  },
  {
    id: 2,
    img:img7,
    title: "Ocean Waves",
  },
  {
    id: 3,
    img:img4,
    title: "Forest Path",
  },
  {
    id: 4,
   img:img6,
    title: "Desert Dunes",
  },
];

export default function ArrowSlider() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const next = () =>
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#ac886e]">
      <div className="relative w-full max-w-3xl mx-4 rounded-2xl overflow-hidden ">
        {/* Image */}
        <img
          src={slides[current].img}
          alt={slides[current].title}
          className="w-full h-[480px] object-contain transition-all duration-500"
        />

        {/* Overlay title */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-#d3ff99/30 to-transparent px-8 py-6">
          <p className="text-white text-2xl font-semibold tracking-wide">
            {slides[current].title}
          </p>
          <p className="text-white text-sm mt-1">
            {current + 1 } / {slides.length}
          </p>
        </div>

        {/* Prev Arrow */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2   text-white rounded-full w-12 h-12 flex items-center justify-center backdrop-blur-sm transition"
        >
            <img src="src\assets\image\left.svg" className="w-15"/>
        </button>

        {/* Next Arrow */}
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2   text-white rounded-full w-12 h-12 flex items-center justify-center backdrop-blur-sm transition"
        >
          <img src="src\assets\image\right.svg" className="w-15"/>
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 right-8 flex gap-2"> 
          {slides.map((_, index) => (   // enga"_" means values irrugu but enagu enga vena.... valuse recive agum but nee use panala nu solra
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                index === current ? "bg-white scale-125" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}