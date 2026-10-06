"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Nigeria Market Entry", href: "#nigeria-market-entry" },
    { name: "Why Danchys", href: "#why-danchys" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-xs py-3 border-b border-slate-100"
          : "bg-white/80 backdrop-blur-sm py-4 border-b border-slate-100/60"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <Link
          href="#"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
          onClick={closeMenu}
          aria-label="Danchys Global Homepage"
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20 group-hover:scale-105 transition-transform">
            <span className="text-white font-black text-xl tracking-tight">D</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl tracking-tight leading-none text-slate-900 group-hover:text-primary transition-colors">
              DANCHYS
            </span>
            <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-primary">
              Global
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-7 font-medium text-sm text-slate-600"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md py-1 px-1.5"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="btn-primary py-2.5 px-6 text-sm"
          >
            Talk to Us
          </Link>
        </nav>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center">
          <button
            type="button"
            className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:text-primary hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-x-0 top-[65px] bottom-0 bg-white z-40 transition-all duration-300 ease-in-out lg:hidden flex flex-col justify-between overflow-y-auto ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-2"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <nav
          className="flex flex-col p-6 sm:p-8 gap-4"
          aria-label="Mobile Navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xl font-semibold text-slate-800 hover:text-primary py-2 transition-colors border-b border-slate-100"
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4">
            <Link
              href="#contact"
              className="btn-primary w-full text-center py-3.5 text-base"
              onClick={closeMenu}
            >
              Talk to Us
            </Link>
          </div>
        </nav>

        <div className="p-6 sm:p-8 bg-slate-50 border-t border-slate-100">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Direct Contact</p>
          <a
            href="mailto:danchysglobal@gmail.com"
            className="block text-slate-700 font-medium text-sm hover:text-primary"
          >
            danchysglobal@gmail.com
          </a>
          <a
            href="tel:+2347030291664"
            className="block text-slate-700 font-medium text-sm mt-1 hover:text-primary"
          >
            +234 703 029 1664 / +234 805 996 4600
          </a>
          <p className="text-xs text-slate-500 mt-2">Lagos, Nigeria</p>
        </div>
      </div>
    </header>
  );
}
