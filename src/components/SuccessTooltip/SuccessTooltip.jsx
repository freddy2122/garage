import React, { useState, useEffect } from 'react';
import { HiCheckCircle, HiXMark } from 'react-icons/hi2';

const SuccessTooltip = ({ message, isVisible, onClose }) => {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShouldShow(true);
      const timer = setTimeout(() => {
        setShouldShow(false);
        setTimeout(() => onClose(), 300);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className={`fixed top-4 right-4 z-50 transform transition-all duration-300 ${
      shouldShow ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
    }`}>
      <div className="bg-green-50 border border-green-200 rounded-lg shadow-lg p-4 flex items-center space-x-3 min-w-[300px]">
        <div className="flex-shrink-0">
          <HiCheckCircle className="w-6 h-6 text-green-600" />
        </div>
        <div className="flex-1">
          <p className="text-green-800 font-medium">{message}</p>
        </div>
        <button
          onClick={() => {
            setShouldShow(false);
            setTimeout(() => onClose(), 300);
          }}
          className="flex-shrink-0 text-green-600 hover:text-green-800 transition-colors"
        >
          <HiXMark className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default SuccessTooltip;
