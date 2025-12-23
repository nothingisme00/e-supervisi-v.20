import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNav = () => {
  const menuItems = [
    { icon: 'dashboard', label: 'Dashboard', path: '/admin/dashboard' },
    { icon: 'group', label: 'Users', path: '/admin/users' },
    { icon: 'visibility', label: 'Supervisi', path: '/admin/supervisions' },
    { icon: 'settings', label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <div className="md:hidden fixed bottom-6 left-4 right-4 bg-white/90 dark:bg-[#1e1e1e]/90 backdrop-blur-md border border-white/20 dark:border-gray-800 shadow-lg rounded-2xl flex justify-between items-center px-6 py-3 z-50 ring-1 ring-black/5 dark:ring-white/5">
      {menuItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
              isActive
                ? 'text-primary scale-110'
                : 'text-text-secondary dark:text-gray-400 hover:text-text-main dark:hover:text-white'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span className={`material-symbols-outlined text-[24px] ${isActive ? 'fill-current' : ''}`}>
                {item.icon}
              </span>
              <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
};

export default BottomNav;
