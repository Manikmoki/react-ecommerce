import React from 'react';
import Header from '../Component/Header';
import Footer from '../Component/Footer'
import { useNavigate } from 'react-router-dom';

export default function Layout({ children }) {
  const navigate = useNavigate();
  // 🔹 Logout
  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header always visible */}
       <Header handleLogout={handleLogout} />

      {/* Page content scrolls */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

    {/* Footer always visible */}
       <Footer />
    </div>
  );
}
