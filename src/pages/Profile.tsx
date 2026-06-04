import React from 'react';
import { Trophy, Code, MessageSquare, Coins, Users2 } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div>
      <div className="flex items-center gap-6 mb-8">
        <div className="w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden bg-gray-200">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Anna" alt="Avatar" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-brand-primary mb-1">Иванова Анна</h1>
          <div className="text-brand-secondary font-medium">Преподаватель английского языка</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-6 border-2 border-yellow-100 shadow-sm">
          <div className="text-brand-secondary text-sm font-bold mb-4">Стаж работы в компании</div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold text-brand-primary">5</span>
            <span className="text-xl font-bold text-brand-secondary">лет</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-green-100 shadow-sm">
          <div className="text-brand-secondary text-sm font-bold mb-4">Достижения</div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-medium text-brand-primary">Лучший преподаватель года</span>
            </div>
            <div className="flex items-center gap-3">
              <Code className="w-5 h-5 text-brand-purple" />
              <span className="text-sm font-medium text-brand-primary">Разработал новый курс A2-B1</span>
            </div>
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium text-brand-primary">100+ положительных отзывов</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="text-brand-secondary text-sm font-bold mb-4">Общая информация</div>
          <div className="space-y-4">
            <div>
              <div className="text-[10px] text-brand-secondary uppercase font-bold tracking-wider mb-1">Дата рождения</div>
              <div className="text-sm font-bold text-brand-primary">15 мая 1992</div>
            </div>
            <div>
              <div className="text-[10px] text-brand-secondary uppercase font-bold tracking-wider mb-1">Образование</div>
              <div className="text-sm font-bold text-brand-primary">МГУ, филологический факультет</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center">
            <Users2 className="w-8 h-8 text-brand-purple" />
          </div>
          <div>
            <div className="text-brand-secondary text-sm font-bold mb-1">С кем преимущественно работает</div>
            <div className="text-lg font-bold text-brand-primary">A0-B1, только группы</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
              <Coins className="w-8 h-8 text-green-500" />
            </div>
            <div>
              <div className="text-brand-secondary text-sm font-bold mb-1">Текущая зарплата</div>
              <div className="text-2xl font-bold text-green-600">150 000 ₸</div>
            </div>
          </div>
          <button className="text-brand-purple font-bold text-sm hover:underline">Подробнее →</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
