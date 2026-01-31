import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../Logo/Logo';

const MobileHeader = () => {
  return (
    <header className="bg-joyce-blue w-full shadow-md sticky top-0 z-50 md:hidden">
      <div className="px-4 py-3 flex items-center justify-between">
        <Logo />
        
        <Link
          to="/abonnement"
          className="bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-2 px-3 rounded-lg transition-colors duration-300 text-sm"
        >
          S'abonner
        </Link>
      </div>
    </header>
  );
};

export default MobileHeader;
