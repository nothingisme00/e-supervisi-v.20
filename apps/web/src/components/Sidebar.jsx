import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { icon: 'dashboard', label: 'Dashboard', path: '/admin/dashboard' },
    { icon: 'group', label: 'User Management', path: '/admin/users' },
    { icon: 'visibility', label: 'Supervision Monitoring', path: '/admin/supervisions' },
    { icon: 'assessment', label: 'Reports', path: '/admin/reports' },
    { icon: 'database', label: 'Master Data', path: '/admin/master' },
    { icon: 'settings', label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <aside 
        className={`hidden md:flex flex-col bg-card-light dark:bg-[#0f0f12] h-full border-r border-[#f1f0f4] dark:border-gray-800 flex-shrink-0 transition-all duration-300 ease-in-out ${
            isCollapsed ? 'w-20' : 'w-64'
        }`}
    >
      <div className="flex flex-col h-full p-4 justify-between">
        <div className="flex flex-col gap-6">
          {/* Logo & Toggle */}
          {/* Logo & Toggle */}
          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-2 pt-2 transition-all duration-300`}>
            <div 
                className={`flex items-center gap-3 ${isCollapsed ? 'cursor-pointer' : ''}`}
                onClick={isCollapsed ? toggleSidebar : undefined}
            >
                <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
                {!isCollapsed && (
                    <h1 className="text-text-main dark:text-white text-xl font-bold tracking-tight truncate">E-Supervisi</h1>
                )}
            </div>
            
            {!isCollapsed && (
                <button 
                    onClick={toggleSidebar}
                    className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-text-secondary dark:text-gray-300 transition-colors"
                >
                    <span className="material-symbols-outlined text-[20px]">menu_open</span>
                </button>
            )}
          </div>
          
          {/* Navigation */}
          <nav className="flex flex-col gap-1">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                title={isCollapsed ? item.label : ''}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group whitespace-nowrap overflow-hidden ${
                    isActive
                      ? 'bg-primary/10 text-primary dark:text-white dark:bg-primary/20'
                      : 'hover:bg-[#f8f8fa] dark:hover:bg-gray-800 text-text-secondary dark:text-gray-400 hover:text-text-main dark:hover:text-white'
                  } ${isCollapsed ? 'justify-center' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span 
                        className={`material-symbols-outlined text-[20px] flex-shrink-0 ${
                            isActive ? '' : 'group-hover:text-text-main dark:group-hover:text-white'
                        }`}
                    >
                        {item.icon}
                    </span>
                    <span 
                        className={`text-sm font-medium leading-normal transition-opacity duration-200 ${
                            isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'
                        }`}
                    >
                        {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
        
        {/* Logout */}
        <button 
            onClick={handleLogout}
            className={`flex w-full cursor-pointer items-center rounded-lg h-10 bg-primary hover:bg-primary-hover text-white text-sm font-bold leading-normal transition-colors overflow-hidden ${
                isCollapsed ? 'justify-center px-0' : 'justify-center px-4'
            }`}
            title={isCollapsed ? 'Logout' : ''}
        >
          <span className="material-symbols-outlined text-[18px]">logout</span>
          <span className={`ml-2 truncate transition-opacity duration-200 ${isCollapsed ? 'hidden' : 'block'}`}>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

