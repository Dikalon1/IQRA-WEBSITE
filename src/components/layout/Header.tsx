import React from 'react';
import { Menu, Bell, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
  collapsed: boolean;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar, collapsed }) => {
  return (
    <header className={`fixed top-0 right-0 h-16 bg-white border-b border-gray-100 transition-all duration-300 z-40 flex items-center justify-between px-6 ${collapsed ? 'left-20' : 'left-[260px]'}`}>
      <button
        onClick={onToggleSidebar}
        className="p-2 hover:bg-gray-50 rounded-lg transition-colors text-brand-secondary"
      >
        <Menu className="w-6 h-6" />
      </button>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-brand-secondary hover:bg-gray-50 rounded-lg transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-brand-error rounded-full border-2 border-white" />
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-gray-100">
          <div className="text-right">
            <div className="text-sm font-bold text-brand-primary leading-tight">Иванова Анна</div>
            <div className="text-[12px] text-brand-secondary">Преподаватель</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Anna" alt="Avatar" />
          </div>
          <ChevronDown className="w-4 h-4 text-brand-secondary" />
        </div>
      </div>
    </header>
  );
};

export default Header;
