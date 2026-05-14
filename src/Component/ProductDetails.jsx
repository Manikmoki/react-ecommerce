
import React from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useShop } from '../Context/ShopContext'
import img9 from '../assets/image/co10.png'
import img5 from '../assets/image/co2.png'
import img2 from '../assets/image/co9.png'
import img3 from '../assets/image/co6.png'
import img4 from '../assets/image/co5.png'
import img6 from '../assets/image/co4.png'
import img1 from '../assets/image/co8.png'
import img8 from '../assets/image/co7.png'
import img7 from '../assets/image/co.png'
import Cards from '../Component/Cards'


const productData = [
  { id: 1, name: "Mountain Peaks", price: "$999", description: "High performance laptop", img: img7 },
  { id: 2, name: "Forest Path",    price: "$699", description: "Latest smartphone",       img: img8 },
  { id: 3, name: "Ocean Waves",    price: "$499", description: "Ocean Waves",              img: img4 },
  { id: 4, name: "Forest Path",    price: "$420", description: "Lightweight tablet",       img: img6 }, // ✅ fixed img
  { id: 5, name: "Desert Dunes",   price: "$340", description: "Lightweight tablet",       img: img9 }, // ✅ fixed img
]

const relatedProducts = [
  { id: 1, img: img7, title: "Mountain Peaks", price: 50 },
     { id: 2, img: img8, title: "Ocean Waves", price: 30 },
     { id: 3, img: img4, title: "Forest Path", price: 20 },
     { id: 4, img: img6, title: "Desert Dunes", price: 30 },
    { id: 5, img: img9, title: "Mountain Peaks", price: 50 },
     { id: 6, img: img1, title: "Ocean Waves", price: 30 },
     { id: 7, img: img5, title: "Forest Path", price: 20 },
     { id: 8, img: img2, title: "Desert Dunes", price: 30 },
]

export default function ProductDetails() {
  const { productId } = useParams()
  const product = productData[productId]
  const { addToCart, addToWishlist } = useShop()
  const navigate = useNavigate()

  if (!product) return <h3>Product not found</h3>

  const handleAddToCart = () => {
    addToCart(product)
    navigate('/cart')
  }

  const handleAddToWishlist = () => {
    addToWishlist(product)
    navigate('/wishlist')
  }

  return (
    <div className="bg-[#faf8f5] min-h-screen">

      {/* Breadcrumb */}
      <nav className="px-10 py-4 text-sm !no-underline">
        <Link to="/" style={{textDecoration:'none'}} className="!no-underline  text-black hover:text-[#2d1816]">Home</Link>
        <span className="mx-2">›</span>
        <Link to="/product" className="!no-underline  text-black  hover:text-[#2d1816]">All Products</Link>
        <span className="mx-2">›</span>
        <span className="text-[#2d1816] font-medium">{product.name}</span>
      </nav>

      {/* ✅ Product Detail - Big Image Left, Info Right */}
      <div className="flex flex-col lg:flex-row gap-10 px-10 py-6">

        {/* Big Image */}
        <div className="flex-1 flex items-center justify-center bg-white rounded-xl shadow p-10">
          <img src={product.img} alt={product.name} className="w-full max-w-[400px] h-[350px] object-contain" />
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col justify-center gap-4">
          <h1 className="text-3xl font-bold font-kaushan text-[#2d1816]">{product.name}</h1>
          <p className="text-2xl font-bold text-yellow-600">{product.price}</p>
          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleAddToCart}
              className="bg-[#2d1816] text-white px-8 py-3 rounded-full font-kaushan hover:bg-[#4a2a27] transition">
              Add to Cart 
            </button>
            <button
              onClick={handleAddToWishlist}
              className="border-2 border-[#2d1816] text-[#2d1816] px-8 py-3 rounded-full font-kaushan hover:bg-[#2d1816] hover:text-white transition">
              Wishlist 
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Related Products - CardSlide merged here */}
      <div className="px-10 py-10">
        <h2 className="text-2xl font-bold font-kaushan text-[#2d1816] mb-6">You May Also Like</h2>
      <Cards products={relatedProducts} Mainclass="flex flex-wrap "  CardClass="w-[200px] h-[220px] border border-black rounded-lg mt-5  " ImgClass='w-35 object-contain mb-10'/>
      </div>

    </div>
  )
}


