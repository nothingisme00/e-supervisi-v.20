import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../contexts/AuthContext';

const Header = ({ isSidebarCollapsed }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'admin': return 'Super Admin';
      case 'kepala_sekolah': return 'Kepala Sekolah';
      case 'guru': return 'Guru';
      default: return role;
    }
  };

  return (
    <header className="flex items-center justify-between bg-card-light dark:bg-[#0f0f12] border-b border-[#f1f0f4] dark:border-gray-800 px-4 md:px-8 py-4 sticky top-0 z-10 transition-colors duration-300">
      <div className="flex items-center gap-4 flex-1">
        {/* Logo (shown when sidebar collapsed) */}
        {isSidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[18px]">shield</span>
            </div>
            <span className="font-bold text-text-main dark:text-white hidden sm:block">E-Supervisi</span>
          </div>
        )}
        
        {/* Search Bar */}
        <div className={`${isSidebarCollapsed ? 'flex-1 max-w-md' : 'flex-1 max-w-lg'}`}>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary dark:text-gray-400">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input
              className="block w-full pl-10 pr-3 py-2 border-none rounded-lg leading-5 bg-[#f1f0f4] dark:bg-gray-800 text-text-main dark:text-white placeholder-text-secondary dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 sm:text-sm h-10 transition-all"
              placeholder="Search..."
              type="text"
            />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 ml-6">
        {/* Theme Toggle */}
        <button 
            onClick={toggleTheme}
            className="p-2 rounded-lg text-text-secondary dark:text-gray-400 hover:bg-[#f1f0f4] dark:hover:bg-gray-800 hover:text-text-main dark:hover:text-white transition-colors"
            title={theme === 'light' ? "Switch to Dark Mode" : "Switch to Light Mode"}
        >
          <span className="material-symbols-outlined text-[24px]">
            {theme === 'light' ? 'dark_mode' : 'light_mode'}
          </span>
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-text-secondary dark:text-gray-400 hover:bg-[#f1f0f4] dark:hover:bg-gray-800 hover:text-text-main dark:hover:text-white transition-colors">
          <span className="material-symbols-outlined text-[24px]">notifications</span>
          <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-card-dark"></span>
        </button>
        
        {/* Divider */}
        <div className="h-6 w-px bg-[#f1f0f4] dark:bg-gray-700"></div>
        
        {/* User Profile with Dropdown */}
        <div className="relative">
          <div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-text-main dark:text-white leading-none">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-text-secondary dark:text-gray-400 mt-1">
                {getRoleLabel(user?.role)}
              </p>
            </div>
            <div
              className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold border border-[#e5e7eb] dark:border-gray-700"
            >
              {user?.name?.charAt(0) || 'A'}
            </div>
            <span className="material-symbols-outlined text-text-secondary dark:text-gray-400 text-[20px]">
              expand_more
            </span>
          </div>
          
          {/* Dropdown Menu */}
          {showDropdown && (
            <>
              {/* Backdrop */}
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowDropdown(false)}
              />
              {/* Menu */}
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-700 shadow-lg z-20 overflow-hidden">
                <div className="px-4 py-3 border-b border-[#f1f0f4] dark:border-gray-700">
                  <p className="text-sm font-medium text-text-main dark:text-white">{user?.name}</p>
                  <p className="text-xs text-text-secondary dark:text-gray-400">{user?.nik}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">logout</span>
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
