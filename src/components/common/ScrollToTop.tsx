import React, { useState, useEffect } from 'react';

const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) { // Show after 300px scroll
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <button
      className={`fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full text-white shadow-lg transition-all duration-300 hover:scale-105 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
      }`}
      style={{ backgroundColor: '#3A9781' }}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#2d7866'; // Darker green on hover
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#3A9781'; // Original green
      }}
    >
      ↑
    </button>
  );
};

export default ScrollToTop;