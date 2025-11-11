import React from 'react';

// Import logo images
import lightLogo from '../../assets/images/logo-white.png';
import darkLogo from '../../assets/images/logo-dark.svg';

interface LogoProps {
  variant: 'light' | 'dark';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ variant, className = '' }) => {
  const logoSource = variant === 'light' ? lightLogo : darkLogo;
  const altText = variant === 'light' ? 'Light Logo' : 'Dark Logo';

  return (
    <img 
      src={logoSource} 
      alt={altText}
      className={`h-8 w-auto ${className}`} // Adjust size as needed
    />
  );
};

export default Logo;