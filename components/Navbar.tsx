"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "About Us", href: "#about" },
    { name: "Process", href: "#process" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? "glass-morphism shadow-sm py-4" : "bg-transparent py-6"
        }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white font-bold text-xl">D</span>
          </div>
          <div className="flex flex-col">
            <span className={`font-bold text-xl tracking-tight leading-none transition-colors ${isScrolled || isMenuOpen ? "text-slate-900" : "text-slate-900 md:text-white"}`}>DANCHYS</span>
            <span className={`text-[10px] font-medium tracking-[0.2em] uppercase transition-colors ${isScrolled || isMenuOpen ? "text-primary" : "text-primary md:text-white/80"}`}>Global</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center gap-8 font-medium transition-colors ${isScrolled ? "text-slate-600" : "text-white"}`}>
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-primary transition-colors">
              {link.name}
            </Link>
          ))}
          <Link href="#contact" className="btn-primary py-2 px-5">Contact</Link>
        </div>

        {/* Mobile menu icon */}
        <div className="md:hidden flex items-center">
          <button
            className={`p-2 rounded-lg transition-colors ${isScrolled || isMenuOpen ? "text-slate-900" : "text-primary bg-white/10"}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-[72px] bg-white h-max z-40 transition-transform duration-300 ease-in-out md:hidden ${isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex flex-col p-8 gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-2xl font-bold text-slate-800 hover:text-primary transition-colors"
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="btn-primary text-center py-4 text-lg mt-4"
            onClick={closeMenu}
          >
            Contact Us
          </Link>

          <div className="mt-auto pt-12 border-t border-slate-100">
            <p className="text-slate-400 text-sm mb-4">Contact Information</p>
            <p className="text-slate-600 font-medium">+234 (0) 803 123 4567</p>
            <p className="text-slate-600 font-medium">info@danchys.com</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
