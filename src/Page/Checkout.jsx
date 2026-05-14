import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useShop } from '../Context/ShopContext'
import toast from "react-hot-toast";

// ✅ Validators
const validators = {
  firstName: (value) => {
    if (!value.trim()) return "First name is required";
    if (value.trim().length < 2) return "First name must be at least 2 characters";
    if (!/^[A-Za-z\s]+$/.test(value)) return "First name must contain only letters";
    return null;
  },
  lastName: (value) => {
    if (!value.trim()) return "Last name is required";
    if (value.trim().length < 2) return "Last name must be at least 2 characters";
    if (!/^[A-Za-z\s]+$/.test(value)) return "Last name must contain only letters";
    return null;
  },
  street1: (value) => {
    if (!value.trim()) return "Street address is required";
    if (value.trim().length < 5) return "Please enter a valid street address";
    return null;
  },
  city: (value) => {
    if (!value.trim()) return "City is required";
    return null;
  },
  state: (value) => {
    if (!value.trim()) return "State is required";
    return null;
  },
  zip: (value) => {
    if (!value.trim()) return "ZIP code is required";
    if (!/^\d{5,6}$/.test(value.trim())) return "Enter a valid ZIP code";
    return null;
  },
  phone: (value) => {
    if (!value.trim()) return "Phone number is required";
    if (!/^\d{10}$/.test(value.trim())) return "Enter a valid 10-digit phone number";
    return null;
  },
  email: (value) => {
    if (!value.trim()) return "Email is required";
    if (!/^(?!.*\.\.)[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]{1,63}(\.[A-Za-z]{2,})+$/.test(value))
      return "Enter a valid email (abc@gmail.com)";
    return null;
  },
};

const REQUIRED_FIELDS = ["firstName", "lastName", "street1", "city", "state", "zip", "phone", "email"];

export default function Checkout() {
  const { cart } = useShop()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    firstName: '', lastName: '', company: '',
    country: 'India', street1: '', street2: '',
    city: '', state: '', zip: '', phone: '', email: '',
    notes: '', payment: 'cod'
  })

  // ✅ Errors state
  const [errors, setErrors] = useState({
    firstName: '', lastName: '', street1: '',
    city: '', state: '', zip: '', phone: '', email: ''
  })

  const subtotal = cart.reduce((total, item) => {
    const price = parseFloat(item.price.replace('$', ''))
    return total + price * item.quantity
  }, 0)

  // ✅ trimStart on type + clear error on type
  const handleChange = (e) => {
    const { name, value } = e.target;
    const noTrimFields = ["phone", "zip", "email"];
    setForm({ ...form, [name]: noTrimFields.includes(name) ? value : value.trimStart() });
    if (errors[name] !== undefined) setErrors({ ...errors, [name]: "" });
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Trim all fields before validating
    const trimmedForm = { ...form };
    REQUIRED_FIELDS.forEach((field) => {
      trimmedForm[field] = form[field].trim();
    });
    setForm(trimmedForm);

    // ✅ Collect all errors at once
    const newErrors = { firstName: '', lastName: '', street1: '', city: '', state: '', zip: '', phone: '', email: '' };
    let hasError = false;

    for (const field of REQUIRED_FIELDS) {
      const error = validators[field](trimmedForm[field]);
      if (error) {
        newErrors[field] = error;
        hasError = true;
      }
    }

    setErrors(newErrors);
    if (hasError) return;

    if (cart.length === 0) { toast.error("Your cart is empty!"); return; }

    toast.success("Order Placed Successfully! 🎉");
    navigate('/');
  }

  const inputClass = (field) =>
    `w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#4ecdc4] transition mt-1 ${
      errors[field] ? "border-red-500" : "border-gray-300"
    }`;

  const labelClass = "text-sm font-semibold text-gray-700";

  // ✅ Reusable error message
  const ErrorMsg = ({ field }) =>
    errors[field] ? <p className="text-red-500 text-xs mt-1">{errors[field]}</p> : null;

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-10 px-4 font-serif">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-[#2d1816] mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col lg:flex-row gap-8">

            {/* ===== LEFT SIDE ===== */}
            <div className="flex-1 flex flex-col gap-8">

              {/* Billing Details */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-[#2d1816] mb-5 italic">Billing details</h2>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className={labelClass}>First name *</label>
                    <input name="firstName" value={form.firstName} onChange={handleChange} className={inputClass("firstName")} />
                    <ErrorMsg field="firstName" />
                  </div>
                  <div className="flex-1">
                    <label className={labelClass}>Last name *</label>
                    <input name="lastName" value={form.lastName} onChange={handleChange} className={inputClass("lastName")} />
                    <ErrorMsg field="lastName" />
                  </div>
                </div>

                <div className="mt-4">
                  <label className={labelClass}>Company name (optional)</label>
                  <input name="company" value={form.company} onChange={handleChange} className={inputClass("company")} />
                </div>

                <div className="mt-4">
                  <label className={labelClass}>Country *</label>
                  <select name="country" value={form.country} onChange={handleChange} className={inputClass("country")}>
                    <option>India</option>
                    <option>Pakistan</option>
                    <option>USA</option>
                    <option>UK</option>
                    <option>UAE</option>
                  </select>
                </div>

                <div className="mt-4">
                  <label className={labelClass}>Street address *</label>
                  <input name="street1" placeholder="House number and street name" value={form.street1} onChange={handleChange} className={inputClass("street1")} />
                  <ErrorMsg field="street1" />
                  <input name="street2" placeholder="Apartment, suite, unit etc. (optional)" value={form.street2} onChange={handleChange} className={`${inputClass("street2")} mt-2`} />
                </div>

                <div className="mt-4">
                  <label className={labelClass}>Town / City *</label>
                  <input name="city" value={form.city} onChange={handleChange} className={inputClass("city")} />
                  <ErrorMsg field="city" />
                </div>

                <div className="flex gap-4 mt-4">
                  <div className="flex-1">
                    <label className={labelClass}>State / County *</label>
                    <input name="state" value={form.state} onChange={handleChange} className={inputClass("state")} />
                    <ErrorMsg field="state" />
                  </div>
                  <div className="flex-1">
                    <label className={labelClass}>Postcode / ZIP *</label>
                    <input name="zip" value={form.zip} onChange={handleChange} className={inputClass("zip")} />
                    <ErrorMsg field="zip" />
                  </div>
                </div>

                <div className="flex gap-4 mt-4">
                  <div className="flex-1">
                    <label className={labelClass}>Phone *</label>
                    <input
                      name="phone"
                      type="number"
                      value={form.phone}
                      onChange={(e) => {
                        if (e.target.value.length <= 10) handleChange(e); // ✅ cap at 10
                      }}
                      className={inputClass("phone")}
                    />
                    <ErrorMsg field="phone" />
                  </div>
                  <div className="flex-1">
                    <label className={labelClass}>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} className={inputClass("email")} />
                    <ErrorMsg field="email" />
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-[#2d1816] mb-5 italic">Additional information</h2>
                <label className={labelClass}>Order notes (optional)</label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Notes about your order, e.g. special notes for delivery."
                  rows={4}
                  className={`${inputClass("notes")} resize-none`}
                />
              </div>
            </div>

            {/* ===== RIGHT SIDE — Order Summary ===== */}
            <div className="w-full lg:w-[360px] flex flex-col gap-6">

              {/* Order Summary */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-[#2d1816] mb-5 italic">Your order</h2>

                <div className="flex justify-between text-sm font-bold text-gray-500 border-b pb-2">
                  <span>Product</span>
                  <span>Subtotal</span>
                </div>

                <div className="flex flex-col gap-3 mt-3 max-h-[250px] overflow-y-auto">
                  {cart.length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-4">No items in cart</p>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-sm border-b pb-2">
                        <div className="flex items-center gap-2">
                          <img src={item.img} className="w-10 h-10 object-contain rounded bg-gray-100" />
                          <span className="text-gray-700 font-medium">{item.name} × {item.quantity}</span>
                        </div>
                        <span className="font-bold text-gray-800">
                          ${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                <div className="flex justify-between text-sm mt-4 border-t pt-3">
                  <span className="font-semibold text-gray-600">Subtotal</span>
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span className="font-semibold text-gray-600">Shipping</span>
                  <span className="text-green-500 font-bold">Free</span>
                </div>
                <div className="flex justify-between text-base mt-3 border-t pt-3">
                  <span className="font-bold text-[#2d1816]">Total</span>
                  <span className="font-bold text-[#4ecdc4] text-lg">${subtotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-[#2d1816] mb-4 italic">Payment</h2>

                <div className="flex flex-col gap-3">
                  {[
                    { value: 'cod', label: 'Cash on Delivery' },
                    { value: 'card', label: 'Credit / Debit Card' },
                    { value: 'upi', label: 'UPI / QR Code' },
                  ].map((method) => (
                    <label key={method.value} className="flex items-center gap-3 cursor-pointer border rounded-lg px-3 py-2 hover:border-[#4ecdc4] transition">
                      <input
                        type="radio"
                        name="payment"
                        value={method.value}
                        checked={form.payment === method.value}
                        onChange={handleChange}
                        className="accent-[#4ecdc4]"
                      />
                      <span className="text-sm font-semibold text-gray-700">{method.label}</span>
                    </label>
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full mt-5 bg-[#4ecdc4] hover:bg-[#3dbdb4] text-white font-bold py-3 rounded-full transition text-sm"
                >
                  Place Order
                </button>

                <Link to="/cart" className="block text-center text-sm text-gray-400 hover:text-gray-600 mt-3 !no-underline">
                  ← Back to Cart
                </Link>
              </div>

            </div>
          </div>
        </form>
      </div>
    </div>
  )
}