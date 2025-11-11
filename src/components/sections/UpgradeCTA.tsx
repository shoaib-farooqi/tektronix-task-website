import React from 'react';
import carImage from '../../assets/images/cars.webp';

const UpgradeCTA: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row items-center lg:gap-10 z-20">
      
      {/* Image Section */}
      <div className="relative md:w-1/2 hidden md:flex items-center justify-center mb-8 md:mb-0">
        
        {/* First Image - Base image */}
        <div className="rounded-2xl overflow-hidden max-w-max ring-8 ring-white w-[300px] lg:w-auto">
          <img
            src={carImage}
            alt="Traffic Survey Equipment"
            width="400"
            height="400"
            className="w-[300px] lg:w-[400px] h-auto object-cover"
          />
        </div>
        
        {/* Second Image - Overlapping with rotation */}
        <div className="absolute top-10 -left-0 2xl:left-32 -rotate-[5deg] rounded-2xl overflow-hidden max-w-max ring-8 ring-white w-[300px] lg:w-auto">
          <img
            src={carImage}
            alt="Traffic Survey Equipment"
            width="400"
            height="400"
            className="w-[300px] lg:w-[400px] h-auto object-cover"
          />
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col md:w-1/2 gap-4 md:gap-8">
        <h1 
          className="text-3xl md:text-4xl lg:text-5xl font-medium"
          style={{ 
            color: '#404040',
            fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
          }}
        >
          <span style={{ color: '#3A9781' }}>Upgrade </span>
          <br />
          Your Traffic Survey Capabilities Today
        </h1>
        
        <div className="flex flex-col gap-4">
          <p 
            className="md:text-lg lg:text-2xl"
            style={{ 
              color: '#404040',
              fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
            }}
          >
            Enhance your Future of Mobility Solutions with Tektronix Technology's next-generation traffic data solutions.
          </p>
          
          <button
  className="
    inline-flex items-center justify-center whitespace-nowrap
    rounded-lg font-semibold transition-all duration-300
    text-white shadow-md hover:opacity-90 cursor-pointer
    text-base sm:text-lg md:text-xl cursor-pointer
    py-4 px-6 sm:py-5 sm:px-8 md:px-10
    bg-gradient-to-r from-[#3A9781] to-[#4B4B4B]
    hover:from-[#348a76] hover:to-[#3f3f3f]
    max-w-max"
  style={{
    fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif',
  }}
>
  Contact Us Today!
</button>

        </div>
      </div>
    </div>
  );
};

export default UpgradeCTA;