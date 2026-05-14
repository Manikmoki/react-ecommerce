import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#7f4b3b] text-white py-10 px-10">
      <div className="flex flex-col lg:flex-row justify-between gap-10">

        {/* Logo & About */}
        <div className="max-w-[250px]">
          <h2 className="text-2xl font-bold font-kaushan text-yellow-400 mb-3">Coco Shop</h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            Sweetness delivered to your doorstep. Fresh chocolates, fast delivery, happy moments.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold font-kaushan mb-3 text-yellow-400">Quick Links</h3>
          <ul className="flex flex-col gap-1 text-sm font-serif text-gray-300">
            <li><Link style={{ color: "#f2e4e3" }} to="/" className="hover:text-yellow-400 font-bold font-serif transition !no-underline text-gray-300">Home</Link></li>
            <li><Link style={{ color: "#f2e4e3" }} to="/product" className="hover:text-yellow-400 transition !no-underline text-gray-300">Shop All</Link></li>
            <li><Link style={{ color: "#f2e4e3" }} to="/cart" className="hover:text-yellow-400 transition !no-underline text-gray-300">Cart</Link></li>
            <li><Link style={{ color: "#f2e4e3" }} to="/wishlist" className="hover:text-yellow-400 transition !no-underline text-gray-300">Wishlist</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold font-kaushan mb-3 text-yellow-400">Contact Us</h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-300">
            <li>📍 123 guru Street, Chennai</li>
            <li>📞 +91 98765 43210</li>
            <li>✉️ hello@cocoshop.com</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-bold font-kaushan mb-3 text-yellow-400">Follow Us</h3>
          <div className="flex gap-4 text-gray-300">
            <a href="#"  style={{ color: "#f2e4e3" }} className="hover:text-yellow-400 transition text-sm !no-underline text-gray-300">Facebook</a>
            <a href="#"  style={{ color: "#f2e4e3" }} className="hover:text-yellow-400 transition text-sm !no-underline text-gray-300">Instagram</a>
            <a href="#"  style={{ color: "#f2e4e3" }} className="hover:text-yellow-400 transition text-sm !no-underline text-gray-300">Twitter</a>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-600 mt-10 pt-5 text-center text-sm text-gray-400">
        © 2025 Coco Shop. All rights reserved.
      </div>
    </footer>
  )
}