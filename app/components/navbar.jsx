// @flow strict
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["about", "experience", "skills", "projects", "education", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "ABOUT", href: "/#about", id: "about" },
    { name: "EXPERIENCE", href: "/#experience", id: "experience" },
    { name: "SKILLS", href: "/#skills", id: "skills" },
    { name: "PROJECTS", href: "/#projects", id: "projects" },
    { name: "EDUCATION", href: "/#education", id: "education" },
    { name: "CONTACT", href: "/#contact", id: "contact" },
  ];

  return (
    <nav
      className={`sticky top-4 z-[100] transition-all duration-300 my-4 rounded-2xl ${
        scrolled
          ? "bg-[#0d1224]/80 backdrop-blur-md border border-[#1b2c68a0]/60 shadow-lg shadow-[#16f2b3]/5 py-3 px-4 sm:px-6"
          : "bg-transparent py-4 px-2"
      }`}
    >
      <div className="flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="text-[#16f2b3] text-xl sm:text-2xl font-extrabold tracking-wider flex items-center gap-2 group"
        >
          <span className="bg-[#16f2b3]/10 text-[#16f2b3] p-1.5 rounded-lg border border-[#16f2b3]/30 group-hover:scale-110 transition-transform duration-300">
            &lt;/&gt;
          </span>
          <span className="bg-gradient-to-r from-[#16f2b3] via-white to-pink-500 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
            PRABHAT
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <Link
                  href={link.href}
                  className={`relative text-xs sm:text-sm font-semibold tracking-wide px-3 py-2 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "text-[#16f2b3] bg-[#16f2b3]/10 border border-[#16f2b3]/20 shadow-sm shadow-[#16f2b3]/20"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#16f2b3] rounded-full shadow-[0_0_8px_#16f2b3]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-200 hover:text-[#16f2b3] p-2 rounded-lg bg-[#101123] border border-[#1b2c68a0]"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-[#1b2c68a0] flex flex-col gap-2 bg-[#0d1224] p-4 rounded-xl border">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm font-medium px-4 py-2.5 rounded-lg transition-colors ${
                activeSection === link.id
                  ? "text-[#16f2b3] bg-[#16f2b3]/10 font-bold"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;