import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, BarChart2, Calendar, Users, Download } from 'lucide-react';
import { groups } from '../mock/groups';
import { students } from '../mock/students';

const GroupDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const group = groups.find(g => g.id === Number(id)) || groups[0];

  // Mocking students in this group
  const groupStudents = students.filter(s => s.stream === group.stream);

  return (
    <div>
      <div className="flex items-center gap-2 mb-6 text-sm">
        <Link to="/groups" className="text-brand-secondary hover:text-brand-purple">Список групп</Link>
        <ChevronRight className="w-4 h-4 text-brand-secondary" />
        <div className="flex items-center gap-3">
          <span className="text-brand-primary font-bold">{group.name}</span>
          <span className="px-3 py-1 bg-brand-light text-brand-purple text-[10px] font-bold rounded-full uppercase tracking-wider border border-brand-purple/20">
            Поток {group.stream}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex gap-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-purple flex items-center justify-center text-white font-black text-xl">
            {group.levelCode}
          </div>
          <div>
            <div className="text-[10px] text-brand-secondary font-bold uppercase tracking-wider mb-1">Текущая группа</div>
            <div className="text-sm font-bold text-brand-primary">Активная стадия</div>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-brand-secondary">
            <BarChart2 className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Уровень</span>
          </div>
          <div className="text-sm font-bold text-brand-primary leading-tight">{group.level.split(' — ')[0]}</div>
          <div className="text-[12px] text-brand-secondary font-medium">Pre-Intermediate</div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-brand-secondary">
            <Calendar className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Формат обучения</span>
          </div>
          <div className="text-sm font-bold text-brand-primary leading-tight">{group.format}</div>
          <div className="text-[12px] text-brand-secondary font-medium">Онлайн</div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-brand-secondary">
            <Users className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Студентов в группе</span>
          </div>
          <div className="text-sm font-bold text-brand-primary leading-tight">{group.activeCount}</div>
          <div className="text-[12px] text-brand-secondary font-medium">Активных студентов</div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-50">
          <div className="flex items-center gap-4">
            <button className="text-sm font-bold text-brand-purple border-b-2 border-brand-purple pb-1">{group.name}</button>
            <span className="px-2.5 py-0.5 bg-gray-100 rounded-md text-[10px] font-bold text-brand-secondary uppercase">{groupStudents.length} студентов</span>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-sm font-bold text-brand-secondary hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" /> Экспорт
          </button>
        </div>

        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="px-6 py-4 text-left text-[10px] font-bold text-brand-secondary uppercase tracking-wider w-16">#</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-brand-secondary uppercase tracking-wider">ФИО</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-brand-secondary uppercase tracking-wider">Номер</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {groupStudents.map((student, idx) => (
              <tr
                key={student.id}
                className="hover:bg-brand-light/30 cursor-pointer transition-colors group"
                onClick={() => window.location.href = `/students/${student.id}`}
              >
                <td className="px-6 py-4 text-sm font-bold text-brand-secondary">{idx + 1}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-purple font-bold text-xs uppercase border border-brand-purple/10">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-sm font-bold text-brand-primary group-hover:text-brand-purple transition-colors">{student.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-brand-secondary">**** {student.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GroupDetail;
