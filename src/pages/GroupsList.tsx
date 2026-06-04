import React from 'react';
import { Search, Building2, ChevronDown, SlidersHorizontal, Users, Clock, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { groups } from '../mock/groups';

const GroupsList: React.FC = () => {
  return (
    <div>
      <h1 className="page-title">Список групп</h1>

      <div className="flex flex-wrap items-center gap-4 mb-8">
        <div className="flex items-center gap-3 px-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm min-w-[240px]">
          <Building2 className="w-5 h-5 text-brand-secondary" />
          <span className="text-sm font-medium text-brand-primary">Отдел: Академический</span>
          <ChevronDown className="w-4 h-4 text-brand-secondary ml-auto" />
        </div>

        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-secondary" />
          <input
            type="text"
            placeholder="Поиск по названию или потоку"
            className="w-full pl-12 pr-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/20 transition-all text-sm"
          />
        </div>

        <div className="flex items-center gap-3 px-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm min-w-[180px]">
          <span className="text-sm font-medium text-brand-primary">Уровень: Все</span>
          <ChevronDown className="w-4 h-4 text-brand-secondary ml-auto" />
        </div>

        <button className="p-2.5 bg-white rounded-xl border border-gray-100 shadow-sm hover:bg-gray-50 transition-colors">
          <SlidersHorizontal className="w-5 h-5 text-brand-secondary" />
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {groups.map((group) => (
          <div
            key={group.id}
            className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden group"
          >
            <div className="absolute top-4 right-4 px-3 py-1 bg-brand-light text-brand-purple text-[10px] font-bold rounded-full uppercase tracking-wider">
              Моя группа
            </div>

            <div className="flex gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center">
                <Users className="w-8 h-8 text-brand-purple" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-brand-primary mb-1">{group.name}</h3>
                <div className="text-brand-secondary text-xs font-bold uppercase tracking-tight">Поток {group.stream}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-brand-secondary font-bold uppercase">
                  <Clock className="w-3 h-3" /> Уровень
                </div>
                <div className="text-[13px] font-bold text-brand-primary truncate">{group.level.split(' — ')[0]}</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-brand-secondary font-bold uppercase">
                  <Users className="w-3 h-3" /> Формат
                </div>
                <div className="text-[13px] font-bold text-brand-primary">{group.format}</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-brand-secondary font-bold uppercase">
                  <Users className="w-3 h-3" /> Студентов
                </div>
                <div className="text-[13px] font-bold text-brand-primary">{group.students}</div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-secondary" />
                <span className="text-[13px] text-brand-secondary font-medium">Расписание: <span className="text-brand-primary font-bold">{group.schedule}</span></span>
              </div>
              <Link
                to={`/groups/${group.id}`}
                className="flex items-center gap-2 px-4 py-2 border border-brand-purple text-brand-purple rounded-xl text-sm font-bold hover:bg-brand-light transition-all"
              >
                Открыть <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroupsList;
