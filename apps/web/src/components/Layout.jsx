import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import BottomNav from './BottomNav';

const Layout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(true);

  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main dark:text-white antialiased h-screen overflow-hidden flex transition-colors duration-300">
      {/* Invisible overlay to close sidebar when clicking outside */}
      {!isSidebarCollapsed && (
        <div 
          className="fixed inset-0 z-30"
          onClick={() => setIsSidebarCollapsed(true)}
        />
      )}
      <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <Header isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />
        <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-8 pb-24 md:pb-8 transition-colors duration-300">
            <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  );
};

export default Layout;
