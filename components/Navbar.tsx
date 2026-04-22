"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-morphism shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">D</span>
          </div>
          <div className="flex flex-col">
            <span className={`font-bold text-xl tracking-tight leading-none ${isScrolled ? "text-slate-900" : "text-slate-900 md:text-white"}`}>DANCHYS</span>
            <span className={`text-[10px] font-medium tracking-[0.2em] uppercase ${isScrolled ? "text-primary" : "text-primary md:text-white/80"}`}>Global</span>
          </div>
        </Link>

        <div className={`hidden md:flex items-center gap-8 font-medium ${isScrolled ? "text-slate-600" : "text-white"}`}>
          <Link href="#services" className="hover:text-primary transition-colors">Services</Link>
          <Link href="#about" className="hover:text-primary transition-colors">About Us</Link>
          <Link href="#process" className="hover:text-primary transition-colors">Process</Link>
          <Link href="#contact" className="btn-primary py-2 px-5">Contact</Link>
        </div>

        {/* Mobile menu icon would go here, simplified for now */}
        <div className="md:hidden">
          <button className="text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
