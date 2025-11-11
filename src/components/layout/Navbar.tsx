import React, { useState } from 'react';
import Logo from '../common/Logo';
import useScrollHandler from '../../hooks/useScrollHandler';

// Remove the isTransparent prop since we'll handle it internally
interface NavbarProps {
  // We'll handle transparency internally via scroll
}

const Navbar: React.FC<NavbarProps> = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isScrolled = useScrollHandler(); // Get scroll state from hook
  
  // Navbar is transparent only when NOT scrolled AND mobile menu is closed
  const isTransparent = !isScrolled && !isMobileMenuOpen;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#' },
    { name: 'Projects', href: '#' },
    { name: 'News', href: '#' },
  ];

  return (
    <div className={`
      z-50 fixed flex justify-between w-full py-5 px-4 sm:px-10 
      transition-all duration-300 top-0
      ${isTransparent ? 'bg-transparent' : 'bg-white shadow-md'}
    `}>
      
      {/* Logo */}
      <div>
        <Logo 
          variant={isTransparent ? 'light' : 'dark'} 
          className="w-28 h-15 lg:w-32 cursor-pointer"
        />
      </div>

      {/* Desktop Navigation */}
      <div className="flex gap-5 justify-end items-center">
        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <p key={link.name} className={`cursor-pointer ${isTransparent ? 'text-white' : 'text-gray-800'}`}>
              {link.name}
            </p>
          ))}
          
          {/* Services with dropdown arrow */}
          <div className="dropdown dropdown-end">
            <div tabIndex={0} className="flex items-center cursor-pointer gap-3">
              <p className={`border-b-2 ${isTransparent ? 'border-white text-white' : 'border-gray-800 text-gray-800'} group-hover:text-black`}>
                Services
              </p>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className={isTransparent ? 'text-white group-hover:text-black' : 'text-gray-800'}
              >
                <path d="m6 9 6 6 6-6"></path>
              </svg>
            </div>
          </div>

          {/* Contact Us Button */}
          <div className={`
            flex items-center gap-3 border-2 px-4 py-2 rounded-lg group cursor-pointer
            ${isTransparent 
              ? 'border-white hover:bg-transparent hover:border-white' 
              : 'border-blue-600 hover:bg-transparent hover:border-blue-600'
            }
          `}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className={isTransparent ? 'text-white group-hover:text-white' : 'text-blue-600 group-hover:text-blue-600'}
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <p className={isTransparent ? 'text-white group-hover:text-white' : 'text-blue-600 group-hover:text-blue-600'}>
              Contact Us
            </p>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="block md:hidden">
          <button 
            className="menu p-2 text-2xl transition-transform duration-300" 
            aria-label="Main Menu"
            style={{ color: isTransparent ? 'white' : 'black' }}
            onClick={toggleMobileMenu}
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`
        absolute top-full left-0 w-full bg-white shadow-lg
        transition-all duration-300 ease-in-out
        ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        overflow-hidden md:hidden
      `}>
        <div className="flex flex-col p-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-800 hover:text-blue-600 py-2 px-4 font-medium transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-3 border-2 border-blue-600 px-4 py-2 rounded-lg text-blue-600 hover:bg-blue-600 hover:text-white transition-colors duration-200">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>Contact Us</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;