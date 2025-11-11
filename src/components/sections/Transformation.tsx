import React from 'react';

const Transformation: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 md:gap-8 md:w-3/4 items-center justify-center mx-auto z-20">
      {/* Main Heading */}
      <h1 
        className="text-3xl md:text-5xl lg:text-5xl font-medium text-center"
        style={{ 
          color: '#404040',
          fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
        }}
      >
        Transform Traffic Management with Smart Survey Solutions
      </h1>
      
      {/* Description */}
      <p 
        className="lg:text-xl text-center"
        style={{ 
          color: '#404040',
          fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
        }}
      >
        Tektronix Technology's Traffic Survey Equipment & Software enable organizations to monitor, 
        analyze, and optimize traffic flow with precision and efficiency. Our advanced traffic 
        monitoring solutions support Wearable Mobility Solutions for on-the-go traffic analysis 
        and field assessments.
      </p>
    </div>
  );
};

export default Transformation;