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
import { Link, Outlet, useParams } from 'react-router-dom'

const products = [
  { id: 1, title: "Mountain Peaks", price: 999, category: "Chocolate Bars", badge: "Limited offer", img: img2 },
  { id: 2,  title: "Ocean Waves", price: 699, category: "Chocolate Bars", img: img3 },
  { id: 3,   title: "Forest Path", price: 499, category: "Chocolate Bars", badge: "Limited offer", img: img6},
  { id: 4,   title: "Desert Dunes", price: 29, category: "Chocolate Truffles", img: img4 },
  { id: 5,   title: "Caramel Chocolate", price: 59, category: "Chocolate Truffles", badge: "Limited offer", img: img3 },
  { id: 6,   title: "Hazelnut  Truffles", price: 199, category: "Gift Boxes", img: img7 },
  { id: 7,   title: "Sea Dark Chocolate", price: 199, category: "Gift Boxes", img:img6 },
]
const categories = ["All Products", "Chocolate Bars", "Chocolate Truffles", "Gift Boxes", "Limited offer"];

export default function Product() {
  const { productId } = useParams()
  const [selectedCategory, setSelectedCategory] = useState("All Products")

  const activeFilterCount = selectedCategory !== "All Products" ? 1 : 0

  const filteredProducts = products.filter(p => {
    if (selectedCategory === "All Products") return true
    if (selectedCategory === "Limited offer") return p.badge === "Limited offer"
    return p.category === selectedCategory
  })

  return (
    <div className="pt-20 font-serif bg-[#faf8f5] min-h-screen">
  {!productId ? (
    <>
      {/* Breadcrumb */}
      <div className="px-10 py-4 text-[13px] text-gray-500">
        <Link style={{textDecoration:"none"}} to="/" className="no-underline text-black hover:text-gray-700">
          Home
        </Link>
        <span className="mx-2">›</span>
        <span className="text-gray-800">{selectedCategory}</span>
      </div>

      <div className="flex flex-col lg:flex-row px-10 gap-10">

        {/* LEFT SIDEBAR */}
        <div className="min-w-[150px]">
          <p className="font-bold text-sm border-b border-gray-300 pb-2 mb-3">
            Browse by</p>
          <ul className="list-none  p-0 m-0">
            {categories.map(cat => (
              <li key={cat} className="mb-2.5">
                <span onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer text-sm ${
                    selectedCategory === cat
                      ? "text-[#6b2737] underline font-bold"
                      : "text-gray-800 hover:text-[#6b2737]" }`}   
                >
                  {cat}
                </span>
              </li>
            ))}
          </ul>

          {/* Filter badge */}
          {activeFilterCount > 0 && (
            <div className="mt-5">
              <p className="font-bold text-sm border-b border-gray-300 pb-2">
                Filter by
              </p>

              <div className="flex items-center gap-2 mt-2">
                <span className="bg-red-600 text-white rounded-full w-5 h-5 text-[11px] flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>

                <span className="text-[13px] text-gray-600">
                  {selectedCategory}
                </span>

                <span
                  onClick={() => setSelectedCategory("All Products")}
                  className="cursor-pointer text-red-600 text-xs hover:underline"
                >
                  ✕
                </span>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex-1">
          <h2 className="text-3xl font-normal mb-1">
            {selectedCategory}
          </h2>

          <p className="text-gray-500 text-sm mb-4">
            Browse our curated selection of premium products.
          </p>

          {/* Product count */}
          <p className="text-[13px] text-gray-600 mb-5">
            {filteredProducts.length} products
          </p>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <div className="grid lg:grid-cols-3 grid-cols-1  gap-10">
              {filteredProducts.map(p => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="!no-underline text-inherit"
                >
                  <div className="border border-gray-200 rounded-lg overflow-hidden bg-white cursor-pointer transition-shadow duration-200 hover:shadow-lg">

                    {/* Image with badge */}
                    <div className="relative ">
                      <img
                        src={p.img}
                        alt={p.title}
                        className="w-full h-[200px] object-cover"
                      />
                      {p.badge && (
                        <span className="absolute top-2 left-2 bg-[#321e1ebf] text-white px-3 py-1 rounded text-sm">
                          {p.badge}
                        </span>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-3 text-black  ">
                      <p style={{textDecoration:'none'}} className=" mb-1 !no-underline">{p.title}</p>
                      <p className="text-gray-600 text-sm"> ${p.price}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  ) : (
    <Outlet />
  )}
</div>
  )
}