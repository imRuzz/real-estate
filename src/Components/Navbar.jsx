import React, { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll position
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
        <div
          className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 
                ${scrolled ? 'bg-[rgba(10,10,10,0.8)] backdrop-blur-md' : 'bg-transparent' }`}
            >

      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32">
        <a href="#home"><img src={logo} alt="Logo" className="w-8 sm:w-12 cursor-pointer"/></a>
        <ul className="hidden md:flex gap-7 text-white font-semibold tracking-wide">
          <a href="#home" className="cursor-pointer hover:text-gray-400">
            Home
          </a>
          <a href="#about" className="cursor-pointer hover:text-gray-400">
            About
          </a>
          <a href="#properties" className="cursor-pointer hover:text-gray-400">
            Properties
          </a>
          <a href="#contact" className="cursor-pointer hover:text-gray-400">
            Contact
          </a>
        </ul>

        <button className="hidden md:block bg-white text-black font-medium px-4 py-2 rounded-full cursor-pointer">
          Sign Up
        </button>

        {/* Hamburger icon */}
        <div
          onClick={() => setShowMobileMenu(true)}
          className={`w-7 h-5 relative cursor-pointer z-40 md:hidden text-white text-2xl ${
            showMobileMenu ? 'hidden' : ''
          }`}
        >
          &#9776;
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden ${
          showMobileMenu ? 'fixed w-full' : 'h-0 w-0'
        } fixed right-0 top-0 bottom-0 overflow-hidden bg-[rgba(10,10,10,0.9)] transform transition-transform duration-300 ${
          showMobileMenu ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div
          className="flex justify-end cursor-pointer z-40 md:hidden p-6 text-white text-3xl"
          onClick={() => setShowMobileMenu(false)}
        >
          &times;
        </div>

        <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
          <a onClick={() => setShowMobileMenu(false)} href="#home" className="px-4 py-2 rounded-full text-white">
            Home
          </a>
          <a onClick={() => setShowMobileMenu(false)} href="#about" className="px-4 py-2 rounded-full text-white">
            About
          </a>
          <a onClick={() => setShowMobileMenu(false)} href="#properties" className="px-4 py-2 rounded-full text-white">
            Properties
          </a>
          <a onClick={() => setShowMobileMenu(false)} href="#contact" className="px-4 py-2 rounded-full text-white">
            Contact
          </a>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
