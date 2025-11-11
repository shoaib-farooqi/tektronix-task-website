import React from 'react';

const KeyBenefits: React.FC = () => {
  const benefits = [
    {
      title: "Enhanced Urban Mobility Planning",
      description: "Improve traffic engineering and road infrastructure based on real-time insights."
    },
    {
      title: "Accurate Traffic Forecasting",
      description: "Utilize AI-driven traffic analytics to predict congestion and optimize transportation networks."
    },
    {
      title: "Cost-Effective Traffic Management",
      description: "Reduce operational costs with automated data collection and cloud-based analytics."
    },
    {
      title: "Regulatory Compliance & Policy Support",
      description: "Align with UAE traffic control measures and global traffic regulations."
    },
    {
      title: "Scalability for Various Applications",
      description: "Ideal for smart cities, toll management, Urban Air Mobility Management, transportation research, and traffic impact assessment."
    }
  ];

  return (
    <div>
      {/* Section Heading */}
      <h1 
        className="text-3xl md:text-5xl lg:text-5xl font-medium text-center md:w-3/4 mx-auto mb-8"
        style={{ 
          color: '#404040',
          fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
        }}
      >
        Key Benefits
      </h1>
      
      {/* Benefits Grid */}
      <div className="container mx-auto py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-6 lg:px-8">
        {benefits.map((benefit, index) => (
          <div 
            key={index}
            className="p-6 rounded-2xl shadow-md hover:shadow-lg text-white transition-all duration-300"
            style={{ 
              backgroundColor: '#3A9781',
              border: '4px solid #1a4f42'
            }}
          >
            <h3 
              className="text-2xl font-semibold tracking-wide mb-2"
              style={{ 
                fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
              }}
            >
              {benefit.title}
            </h3>
            <p 
              className="text-gray-100 leading-relaxed"
              style={{ 
                fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif',
                fontSize: '16px'
              }}
            >
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyBenefits;