import React, { useState, useEffect } from 'react';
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
  HiBuildingOffice,
  HiCreditCard
} from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { clearGarageToken, getGarageToken } from '../../lib/auth';

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [professionalType, setProfessionalType] = useState('garage');
  const [professionalName, setProfessionalName] = useState('Garage');
  const location = useLocation();
  const navigate = useNavigate();

  // Charger le type de professionnel
  useEffect(() => {
    const loadProfessionalType = async () => {
      const token = getGarageToken();
      if (!token) return;

      try {
        const data = await apiFetch('/api/garage/me', {
          headers: authHeader(token),
        });
        const type = data?.garage?.type || 'garage';
        setProfessionalType(type);
        
        // Définir le nom selon le type
        const names = {
          'garage': 'Garage',
          'moto': 'Mécanicien Moto',
          'vulcanisateur': 'Vulcanisateur'
        };
        setProfessionalName(names[type] || 'Garage');
      } catch (e) {
        console.error('Error loading professional type:', e);
      }
    };
    loadProfessionalType();
  }, []);

  // Générer les items de menu selon le type
  const getMenuItems = () => {
    const basePath = professionalType === 'garage' ? '/garagiste' : 
                     professionalType === 'moto' ? '/moto' : '/vulcanisateur';
    
    return [
      { path: `${basePath}/dashboard`, icon: HiHome, label: 'Tableau de bord' },
      { path: `${basePath}/demandes`, icon: HiChartBar, label: 'Demandes' },
      { path: `${basePath}/localisation`, icon: HiMapPin, label: 'Localisation' },
      { path: `${basePath}/audio`, icon: HiMicrophone, label: 'Description audio' },
      { path: `${basePath}/profil`, icon: HiBuildingOffice, label: 'Mon profil' },
      { path: `${basePath}/abonnement`, icon: HiCreditCard, label: 'Abonnement' },
      { path: `${basePath}/parametres`, icon: HiCog6Tooth, label: 'Paramètres' },
    ];
  };

  const menuItems = getMenuItems();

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
        md:translate-x-0
        w-64
      `}>
        <div className="h-full flex flex-col">
          {/* Header sidebar */}
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="relative">
                <span className="text-gray-900 text-xl font-bold tracking-wide">makena</span>
                <svg
                  className="absolute bottom-0 right-0"
                  width="50"
                  height="18"
                  viewBox="0 0 50 18"
                  style={{ transform: 'translateX(8px) translateY(2px)' }}
                >
                  <line x1="0" y1="13" x2="38" y2="13" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="42" cy="13" r="3.5" fill="#f97316" />
                  <line x1="4" y1="13" x2="4" y2="7" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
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
                const token = getGarageToken();
                const run = async () => {
                  try {
                    if (token) {
                      await apiFetch('/api/garage/logout', {
                        method: 'POST',
                        headers: {
                          ...authHeader(token),
                        },
                      });
                    }
                  } catch (e) {
                    console.error(e);
                  } finally {
                    clearGarageToken();
                    const loginPath = professionalType === 'garage' ? '/garagiste/login' :
                                     professionalType === 'moto' ? '/moto/login' : '/vulcanisateur/login';
                    navigate(loginPath);
                  }
                };

                run();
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
              <span className="font-bold text-lg text-gray-900">makena</span>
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
