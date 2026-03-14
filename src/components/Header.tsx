"use client";

import { useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Shop", href: "#shop" },
  { label: "Press", href: "#press" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#"
            className="editorial-heading text-xl lg:text-2xl tracking-tight text-charcoal"
          >
            Pecos Jane
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs tracking-[0.2em] uppercase text-warm-gray hover:text-terracotta transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Instagram CTA - Desktop */}
          <a
            href="https://instagram.com/pecosjanevintage"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block text-xs tracking-[0.15em] uppercase border border-charcoal px-5 py-2 hover:bg-charcoal hover:text-cream transition-all duration-300"
          >
            @pecosjanevintage
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-px bg-charcoal transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-charcoal transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-charcoal transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-96 border-t border-cream-dark" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col items-center py-8 gap-6 bg-cream/95 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-xs tracking-[0.2em] uppercase text-warm-gray hover:text-terracotta transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://instagram.com/pecosjanevintage"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.15em] uppercase border border-charcoal px-5 py-2 hover:bg-charcoal hover:text-cream transition-all duration-300"
          >
            @pecosjanevintage
          </a>
        </nav>
      </div>
    </header>
  );
}
