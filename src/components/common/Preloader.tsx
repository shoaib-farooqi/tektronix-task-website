import React from 'react';

const Preloader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="text-center">
        <img 
          src="https://www.tektronixllc.com/_next/image?url=%2Floader.gif&w=1080&q=75" 
          alt="Loading..." 
          className="mx-auto w-64 h-64 md:w-96 md:h-96 lg:w-128 lg:h-128"
        />
        <p className="mt-6 text-xl md:text-2xl text-gray-600 font-medium">Loading...</p>
      </div>
    </div>
  );
};

export default Preloader;