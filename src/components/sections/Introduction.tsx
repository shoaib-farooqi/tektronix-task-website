import React from 'react';

const Introduction: React.FC = () => {
  return (
      <div className="flex flex-col gap-4 md:gap-8 md:w-3/4 items-center justify-center mx-auto z-20 px-4 sm:px-6 lg:px-8"
        style={{ maxWidth: '1200px' }} // Added max-width for better control
      >
        {/* Main Heading */}
        <h1 
          className="text-3xl md:text-4xl lg:text-5xl font-medium text-center leading-tight"
          style={{ 
            color: '#404040',
            fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif',
          }}
        >
          Optimize Traffic Management with Advanced Survey Solutions
        </h1>
        
        {/* Description */}
        <p 
          className="text-lg lg:text-xl text-center leading-relaxed max-w-4xl"
          style={{ 
            color: '#404040',
            fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif',
          }}
        >
          Tektronix Technology's Traffic Survey Equipment & Software provide accurate, 
          real-time traffic data for monitoring, planning, and optimization. Our intelligent 
          solutions empower urban planners, transportation agencies, and mobility experts 
          to make informed decisions based on precise traffic analysis and predictive insights.
        </p>
      </div>
  );
};

export default Introduction;