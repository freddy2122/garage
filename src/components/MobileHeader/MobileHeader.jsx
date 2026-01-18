import React from 'react';
import { Link } from 'react-router-dom';

const MobileHeader = () => {
  return (
    <header className="bg-joyce-blue w-full shadow-md sticky top-0 z-50 md:hidden">
      <div className="px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-gradient-to-br from-joyce-orange to-orange-600 text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg">
            J
          </div>
          <span className="text-white text-xl font-bold tracking-wide">
            JOYCE
          </span>
        </Link>
        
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
