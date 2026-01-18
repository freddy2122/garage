import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  HiBars3,
  HiXMark,
  HiHome,
  HiChartBar,
  HiMapPin,
  HiMicrophone,
  HiCog6Tooth,
  HiArrowRightOnRectangle,
  HiBuildingOffice
} from 'react-icons/hi2';

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/garagiste/dashboard', icon: HiHome, label: 'Tableau de bord' },
    { path: '/garagiste/demandes', icon: HiChartBar, label: 'Demandes' },
    { path: '/garagiste/localisation', icon: HiMapPin, label: 'Localisation' },
    { path: '/garagiste/audio', icon: HiMicrophone, label: 'Description audio' },
    { path: '/garagiste/profil', icon: HiBuildingOffice, label: 'Mon profil' },
    { path: '/garagiste/parametres', icon: HiCog6Tooth, label: 'Paramètres' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:z-auto
        w-64
      `}>
        <div className="h-full flex flex-col">
          {/* Header sidebar */}
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-joyce-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">J</span>
              </div>
              <span className="font-bold text-xl text-gray-900">JOYCE</span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-gray-500 hover:text-gray-700"
            >
              <HiXMark className="w-6 h-6" />
            </button>
          </div>

          {/* Menu navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
                    ${isActive(item.path)
                      ? 'bg-joyce-orange text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer sidebar */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => {
                // Logout logic here
                navigate('/');
              }}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <HiArrowRightOnRectangle className="w-5 h-5" />
              <span className="font-medium">Déconnexion</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="md:ml-64">
        {/* Mobile header */}
        <header className="bg-white shadow-sm border-b border-gray-200 md:hidden sticky top-0 z-30">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-700 hover:text-gray-900"
            >
              <HiBars3 className="w-6 h-6" />
            </button>
            <Link to="/" className="flex items-center space-x-2">
              <span className="font-bold text-lg text-gray-900">JOYCE</span>
            </Link>
            <div className="w-6"></div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
