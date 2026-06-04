import React from 'react';
import { Search, Building2, ChevronDown, SlidersHorizontal, Clock, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { students } from '../mock/students';

const StudentsList: React.FC = () => {
  return (
    <div>
      <h1 className="page-title">Список студентов</h1>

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
            placeholder="Поиск студента"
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
        {students.map((student) => (
          <Link
            key={student.id}
            to={`/students/${student.id}`}
            className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} alt="Avatar" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-lg font-bold text-brand-primary group-hover:text-brand-purple transition-colors">
                    {student.name}
                  </h3>
                  <span className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded-full uppercase tracking-wider">
                    {student.status}
                  </span>
                </div>
                <div className="text-brand-secondary text-xs font-bold mb-4">Поток {student.stream}</div>

                <div className="flex items-center gap-6 pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-brand-secondary" />
                    <span className="text-[13px] text-brand-secondary font-medium">Уровень: <span className="text-brand-primary font-bold">{student.level}</span></span>
                  </div>
                  <div className="h-4 w-px bg-gray-100" />
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-brand-secondary" />
                    <span className="text-[13px] text-brand-secondary font-medium">**** {student.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StudentsList;
