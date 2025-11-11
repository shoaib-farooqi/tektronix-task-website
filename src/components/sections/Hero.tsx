import React from 'react';
import heroBg from '../../assets/images/hero-bg.webp';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image - Fully responsive */}
      <img
        src={heroBg}
        alt="Traffic Survey Equipment"
        className="absolute inset-0 w-full h-full object-fit object-center min-h-[600px] brightness-50"
      />
      
      {/* Content - Responsive positioning */}
      <div className="z-40 absolute left-4 lg:left-16 px-4 lg:px-0 w-[90%] lg:w-[45%] flex flex-col gap-4 lg:gap-8 text-white text-left top-1/4 lg:top-[30vh]">
        
        {/* Main heading - Responsive font sizes */}
        <h1 
          className="text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight"
          style={{ fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif' }}
        >
          Traffic Survey Equipment & Software
        </h1>
        
        <div className="flex flex-col gap-3 lg:gap-4">
          
          {/* Subtitle - Responsive font sizes */}
          <p 
            className="text-lg sm:text-xl lg:text-2xl"
            style={{ fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif' }}
          >
            Data-Driven Mobility Insights
          </p>
        

          <button
  className="
    inline-flex items-center justify-center whitespace-nowrap 
    font-medium transition-all duration-300 text-white shadow-md 
    rounded-full w-fit cursor-pointer select-none
    text-base sm:text-lg md:text-xl
    py-3 sm:py-4 md:py-3
    px-8 sm:px-12 md:px-20
    bg-gradient-to-r from-[#3A9781] to-[#4B4B4B]
    hover:from-[#348a76] hover:to-[#3f3f3f]
  "
  style={{
    fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif',
  }}
>
  Try Now
</button>

        </div>
      </div>
    </section>
  );
};

export default Hero;





