"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Map", href: "#map" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/95 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center gap-3 group">
            <span className="text-4xl animate-float">🍔</span>
            <div>
              <h1
                className="text-2xl font-extrabold text-white tracking-tight group-hover:text-secondary transition-colors"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                NOOR BABA
              </h1>
              <p className="text-[10px] uppercase tracking-[4px] text-secondary -mt-1 font-semibold">
                Fast Food
              </p>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-300 hover:text-secondary font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-secondary after:transition-all hover:after:w-full"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:03002698388"
              className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full font-bold transition-all hover:scale-105 animate-pulse-glow"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              📞 Order Now
            </a>
          </div>

          <button
            className="md:hidden text-white text-3xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-dark border-t border-gray-700 px-4 py-4 space-y-1">
          {links.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-gray-300 hover:text-secondary hover:bg-white/5 py-3 px-4 rounded-xl font-medium transition-all animate-fade-in-up"
              style={{ animationDelay: `${i * 50}ms`, fontFamily: "'Poppins', sans-serif" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:03002698388"
            onClick={() => setIsOpen(false)}
            className="block bg-primary text-white text-center py-3 rounded-xl font-bold mt-2 hover:bg-primary-dark transition-all"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            📞 Call: 0300-2698388
          </a>
        </div>
      </div>
    </nav>
  );
}
