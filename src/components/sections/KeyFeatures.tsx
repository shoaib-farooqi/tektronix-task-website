import React from 'react';

const KeyFeatures: React.FC = () => {
  const features = [
    {
      title: "Comprehensive Data Gathering",
      description: "Capture traffic volume measurement, vehicle counts, speed, congestion patterns, and monitor roadway traffic counts, pedestrian traffic, and cycle movement with IoT-based automated data collection."
    },
    {
      title: "Advanced Traffic Analysis",
      description: "Utilize automated video analytics for vehicle detection, movement tracking, traffic flow analysis, and enhanced visualization with augmented and virtual reality tools for traffic modeling and simulation."
    },
    {
      title: "Diverse Traffic Measurement",
      description: "Monitor traffic across urban roads, intersections, pedestrian pathways, and bike lanes with IoT-based monitoring systems and real-time data transmission via 5G networks."
    },
    {
      title: "Secure Data Management",
      description: "Store and access traffic insights securely with cloud-based software, generate traffic statistics, perform road network analysis, and create customized reports with seamless data integration."
    },
    {
      title: "Real-Time Location Insights",
      description: "Deploy geo-tagged sensors for location-based traffic analysis, enhance traffic forecasting with advanced algorithms, and improve communication with VoIP solutions for real-time alerts."
    },
    {
      title: "Interactive Traffic Reports",
      description: "Generate traffic impact assessments with interactive heat maps, congestion trends, and vehicle flow monitoring, while developing cross-platform solutions for traffic modeling in the UAE, Saudi Arabia, Oman, and Qatar."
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
        Key Features
      </h1>
      
      {/* Features Grid */}
      <div className="container mx-auto py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-6 lg:px-8">
        {features.map((feature, index) => (
          <div 
            key={index}
            className="p-6 rounded-2xl shadow-md hover:shadow-lg text-white transition-all duration-300"
            style={{ 
              backgroundColor: '#3A9781',
              border: '4px solid #1a4f42' // Darker green for border
            }}
          >
            <h3 
              className="text-2xl font-semibold tracking-wide mb-2"
              style={{ 
                fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
              }}
            >
              {feature.title}
            </h3>
            <p 
              className="text-gray-100 leading-relaxed"
              style={{ 
                fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif',
                fontSize: '16px'
              }}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyFeatures;