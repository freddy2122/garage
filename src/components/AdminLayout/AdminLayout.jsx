import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  HiBars3,
  HiXMark,
  HiHome,
  HiBuildingOffice,
  HiCheckCircle,
  HiChartBar,
  HiUsers,
  HiCog6Tooth,
  HiArrowRightOnRectangle,
  HiShieldCheck,
  HiChatBubbleLeftRight
} from 'react-icons/hi2';
import { apiFetch, authHeader } from '../../lib/api';
import { clearAdminToken, getAdminToken } from '../../lib/auth';

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/admin/dashboard', icon: HiHome, label: 'Tableau de bord' },
    { path: '/admin/garages', icon: HiBuildingOffice, label: 'Gestion des garages' },
    { path: '/admin/validation', icon: HiCheckCircle, label: 'Validation des inscriptions' },
    { path: '/admin/demandes', icon: HiChartBar, label: 'Toutes les demandes' },
    { path: '/admin/temoignages', icon: HiChatBubbleLeftRight, label: 'Témoignages' },
    { path: '/admin/utilisateurs', icon: HiUsers, label: 'Utilisateurs' },
    { path: '/admin/statistiques', icon: HiChartBar, label: 'Statistiques' },
    { path: '/admin/parametres', icon: HiCog6Tooth, label: 'Paramètres' },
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
              <span className="text-xs text-gray-500 ml-2">Administration</span>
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
                      ? 'bg-red-600 text-white'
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
          <div className="p-4 border-t border-gray-200 space-y-2">
            <Link
              to="/"
              className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <span className="text-sm font-medium">Retour au site</span>
            </Link>
            <button
              onClick={() => {
                const token = getAdminToken();
                const run = async () => {
                  try {
                    if (token) {
                      await apiFetch('/api/admin/logout', {
                        method: 'POST',
                        headers: {
                          ...authHeader(token),
                        },
                      });
                    }
                  } catch (e) {
                    console.error(e);
                  } finally {
                    clearAdminToken();
                    navigate('/admin/login');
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
              <span className="text-xs text-gray-500">Admin</span>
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

export default AdminLayout;
