import React from 'react';
import { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Introduction from './components/sections/Introduction';
import KeyFeatures from './components/sections/KeyFeatures';
import KeyBenefits from './components/sections/KeyBenefits';
import Transformation from './components/sections/Transformation';
import UpgradeCTA from './components/sections/UpgradeCTA';
import Footer from './components/sections/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import Preloader from './components/common/Preloader';

function App() {
 const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for preloader
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // 3 seconds 

    return () => clearTimeout(timer);
  }, []);

  // Show preloader while loading
  if (isLoading) {
    return <Preloader />;
  }


  return (
    <div className="min-h-screen">
      <Navbar  />
      <Hero />
       <div className="container flex flex-col gap-10 md:gap-20 mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <Introduction />
      <KeyFeatures />
      <KeyBenefits />
      <Transformation />
      <UpgradeCTA />
    </div>
    <div className="border-t border-gray-300 my-8"></div>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;