import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  GraduationCap, UserCircle, Calendar, Users,
  UsersRound, BarChart2, MessageCircle, BookOpen
} from 'lucide-react';
import TipCard from './TipCard';

const navItems = [
  { path: '/profile', icon: UserCircle, label: 'Профиль' },
  { path: '/schedule', icon: Calendar, label: 'Расписание' },
  { path: '/students', icon: Users, label: 'Список студентов' },
  { path: '/groups', icon: UsersRound, label: 'Список групп' },
  { path: '/kpi', icon: BarChart2, label: 'KPI статистика' },
  { path: '/questions', icon: MessageCircle, label: 'Вопросы студентов', badge: 3 },
  { path: '/materials', icon: BookOpen, label: 'Материалы' },
];

const Sidebar: React.FC<{ collapsed?: boolean }> = ({ collapsed }) => {
  return (
    <aside className={`fixed left-0 top-0 h-full bg-brand-navy transition-all duration-300 z-50 flex flex-col ${collapsed ? 'w-20' : 'w-[260px]'} p-4`}>
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="bg-white/10 p-2 rounded-lg">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        {!collapsed && (
          <div className="text-white text-[14px] font-bold leading-tight">
            Панель<br />преподавателя
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-3 rounded-xl transition-all
              ${isActive ? 'bg-white/15 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'}
            `}
          >
            <item.icon className="w-6 h-6 flex-shrink-0" />
            {!collapsed && (
              <span className="text-sm font-medium flex-1">{item.label}</span>
            )}
            {!collapsed && item.badge && (
              <span className="bg-brand-error text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {!collapsed && <TipCard />}
    </aside>
  );
};

export default Sidebar;
