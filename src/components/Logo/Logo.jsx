import React from 'react';
import { Link } from 'react-router-dom';

const Logo = ({ className = '', showText = true, linkTo = '/', textColor = 'text-white', size = 'md' }) => {
  const textSizeClass = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-xl md:text-2xl';
  const svgWidth = size === 'sm' ? '45' : size === 'lg' ? '70' : '60';
  const svgHeight = size === 'sm' ? '16' : size === 'lg' ? '24' : '20';
  const svgTransform = size === 'sm' ? 'translateX(8px) translateY(1px)' : size === 'lg' ? 'translateX(12px) translateY(3px)' : 'translateX(10px) translateY(2px)';
  
  const logoContent = (
    <div className={`flex items-center ${className}`}>
      {/* Logo makena - Texte avec clé orange */}
      <div className="relative inline-block">
        {/* Texte "makena" */}
        <span className={`${textColor} ${textSizeClass} font-bold tracking-wide relative z-10 inline-block`}>
          makena
        </span>
        {/* Clé orange qui s'étend sous "na" */}
        <svg
          className="absolute bottom-0 right-0"
          width={svgWidth}
          height={svgHeight}
          viewBox="0 0 60 20"
          style={{ transform: svgTransform }}
        >
          {/* Ligne horizontale de la clé (souligne "na") */}
          <line
            x1="0"
            y1="15"
            x2="45"
            y2="15"
            stroke="#f97316"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Tête de la clé (cercle à droite) */}
          <circle
            cx="50"
            cy="15"
            r="4"
            fill="#f97316"
          />
          {/* Manche de la clé (vertical) */}
          <line
            x1="5"
            y1="15"
            x2="5"
            y2="8"
            stroke="#f97316"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );

  if (linkTo) {
    return (
      <Link to={linkTo} className="group inline-block">
        {logoContent}
      </Link>
    );
  }

  return logoContent;
};

export default Logo;
