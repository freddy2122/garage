import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  HiHome,
  HiWrenchScrewdriver,
  HiShoppingBag,
  HiMapPin
} from 'react-icons/hi2';

const MobileNav = () => {
  const location = useLocation();

  const navItems = [
    {
      path: '/',
      icon: HiHome,
      label: 'Accueil'
    },
    {
      path: '/recherche-garages',
      icon: HiMapPin,
      label: 'Garages'
    },
    {
      path: '/services',
      icon: HiWrenchScrewdriver,
      label: 'Services'
    },
    {
      path: '/boutique',
      icon: HiShoppingBag,
      label: 'Boutique'
    }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50 md:hidden">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors duration-200 ${
                active ? 'text-joyce-orange' : 'text-gray-500'
              }`}
            >
              <IconComponent className={`w-6 h-6 mb-1 ${active ? 'scale-110' : ''} transition-transform duration-200`} />
              <span className={`text-xs font-medium ${active ? 'font-bold' : ''}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;
