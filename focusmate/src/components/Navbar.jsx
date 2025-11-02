// src/components/Navbar.jsx
import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-purple-600 to-blue-500 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold tracking-wide">DigitalWell</h1>
      <div className="flex gap-6">
        <a href="/" className="hover:text-gray-200">Home</a>
        <a href="/insights" className="hover:text-gray-200">Insights</a>
      </div>
    </nav>
  );
};

export default Navbar;
