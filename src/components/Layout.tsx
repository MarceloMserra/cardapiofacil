import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Calendar, ShoppingCart, Activity, Settings } from 'lucide-react';
import { useApp } from '../store/AppContext';

const Layout: React.FC = () => {
  const location = useLocation();
  const { profile } = useApp();

  if (!profile && location.pathname !== '/onboarding') {
    return <Outlet />;
  }

  const navItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/plan', icon: Calendar, label: 'Cardápio' },
    { path: '/shopping', icon: ShoppingCart, label: 'Compras' },
    { path: '/progress', icon: Activity, label: 'Evolução' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-emerald-600">Cardápio IR Fácil</h1>
          <Link to="/settings" className="p-2 text-gray-500 hover:text-emerald-600">
            <Settings size={20} />
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-md w-full mx-auto p-4 pb-24">
        <Outlet />
      </main>

      {profile && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10">
          <div className="max-w-md mx-auto flex justify-around">
            {navItems.map(item => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center py-3 px-4 ${
                    isActive ? 'text-emerald-600' : 'text-gray-500'
                  }`}
                >
                  <Icon size={24} />
                  <span className="text-xs mt-1 font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};

export default Layout;
