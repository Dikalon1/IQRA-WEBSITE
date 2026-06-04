import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const AppShell: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-brand-background">
      <Sidebar collapsed={collapsed} />
      <Header
        collapsed={collapsed}
        onToggleSidebar={() => setCollapsed(!collapsed)}
      />
      <main className={`transition-all duration-300 pt-16 ${collapsed ? 'pl-20' : 'pl-[260px]'}`}>
        <div className="p-8">
          <Outlet context={{ collapsed }} />
        </div>
      </main>
    </div>
  );
};

export default AppShell;
