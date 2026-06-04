import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const Schedule: React.FC = () => {
  const [view, setView] = useState<'day' | 'month'>('day');

  const hours = Array.from({ length: 16 }, (_, i) => i + 8);

  return (
    <div>
      <h1 className="page-title">Расписание</h1>

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-white rounded-lg transition-colors border border-gray-200">
              <ChevronLeft className="w-5 h-5 text-brand-secondary" />
            </button>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-100 shadow-sm">
              <CalendarIcon className="w-5 h-5 text-brand-purple" />
              <span className="font-bold text-brand-primary">2 июня 2025, Понедельник</span>
            </div>
            <button className="p-2 hover:bg-white rounded-lg transition-colors border border-gray-200">
              <ChevronRight className="w-5 h-5 text-brand-secondary" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex p-1 bg-gray-100 rounded-xl">
            <button
              onClick={() => setView('day')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${view === 'day' ? 'bg-white text-brand-purple shadow-sm' : 'text-brand-secondary'}`}
            >
              День
            </button>
            <button
              onClick={() => setView('month')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${view === 'month' ? 'bg-white text-brand-purple shadow-sm' : 'text-brand-secondary'}`}
            >
              Месяц
            </button>
          </div>
          <button className="px-6 py-2.5 bg-white border border-brand-purple text-brand-purple rounded-xl text-sm font-bold hover:bg-brand-light transition-colors">
            Сегодня
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-brand-purple text-white rounded-xl text-sm font-bold hover:bg-opacity-90 transition-all shadow-lg shadow-brand-purple/20">
            <Plus className="w-5 h-5" />
            Добавить занятие
          </button>
        </div>
      </div>

      {view === 'day' ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="relative">
            {hours.map((hour) => (
              <div key={hour} className="flex border-b border-gray-50 group h-[80px]">
                <div className="w-20 py-4 px-4 text-xs font-medium text-brand-secondary text-right border-r border-gray-50 bg-gray-50/30">
                  {hour < 10 ? `0${hour}` : hour}:00
                </div>
                <div className="flex-1 relative">
                  {/* Grid Lines */}
                  <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gray-50 pointer-events-none" />
                </div>
              </div>
            ))}

            {/* Events Overlay */}
            <div className="absolute top-0 left-20 right-0 h-full pointer-events-none">
              {/* 09:00–10:00 */}
              <div className="absolute left-4 right-4 top-[0px] h-[80px] bg-brand-light border-l-4 border-brand-purple rounded-xl p-3 pointer-events-auto cursor-pointer hover:shadow-md transition-all">
                <div className="text-xs font-bold text-brand-purple mb-1">09:00 – 10:00</div>
                <div className="text-sm font-bold text-brand-primary">Аружан — Индивидуальный урок</div>
              </div>

              {/* 11:30–12:30 */}
              <div className="absolute left-4 right-4 top-[280px] h-[80px] bg-brand-light border-l-4 border-brand-purple rounded-xl p-3 pointer-events-auto cursor-pointer hover:shadow-md transition-all">
                <div className="text-xs font-bold text-brand-purple mb-1">11:30 – 12:30</div>
                <div className="text-sm font-bold text-brand-primary">Группа A2</div>
              </div>

              {/* 14:00–15:30 */}
              <div className="absolute left-4 right-4 top-[480px] h-[120px] bg-brand-light border-l-4 border-brand-purple rounded-xl p-3 pointer-events-auto cursor-pointer hover:shadow-md transition-all">
                <div className="text-xs font-bold text-brand-purple mb-1">14:00 – 15:30</div>
                <div className="text-sm font-bold text-brand-primary">Созвон со студентом</div>
              </div>

              {/* 17:00–18:00 */}
              <div className="absolute left-4 right-4 top-[720px] h-[80px] bg-brand-light border-l-4 border-brand-purple rounded-xl p-3 pointer-events-auto cursor-pointer hover:shadow-md transition-all">
                <div className="text-xs font-bold text-brand-purple mb-1">17:00 – 18:00</div>
                <div className="text-sm font-bold text-brand-primary">Speaking Club</div>
              </div>

              {/* 20:00–21:00 */}
              <div className="absolute left-4 right-4 top-[960px] h-[80px] bg-brand-light border-l-4 border-brand-purple rounded-xl p-3 pointer-events-auto cursor-pointer hover:shadow-md transition-all">
                <div className="text-xs font-bold text-brand-purple mb-1">20:00 – 21:00</div>
                <div className="text-sm font-bold text-brand-primary">Проверка материалов</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <div className="grid grid-cols-7 mb-4">
            {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(day => (
              <div key={day} className="text-center text-sm font-bold text-brand-secondary py-2">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-px bg-gray-100 rounded-2xl overflow-hidden border border-gray-100">
            {Array.from({ length: 35 }).map((_, i) => {
              const day = i - 0; // Simplified for mockup
              const isToday = day === 2;
              const hasEvents = [2, 3, 5, 6, 8, 10].includes(day);

              return (
                <div key={i} className="min-h-[120px] bg-white p-4 group cursor-pointer hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-bold ${isToday ? 'w-8 h-8 flex items-center justify-center bg-brand-purple text-white rounded-full' : 'text-brand-primary'}`}>
                      {day > 0 && day <= 30 ? day : ''}
                    </span>
                  </div>
                  {day > 0 && day <= 30 && hasEvents && (
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-brand-light rounded-lg">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
                      <span className="text-[10px] font-bold text-brand-purple">Есть занятия</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;
