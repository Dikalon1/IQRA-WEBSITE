import React, { useState } from 'react';
import { Calendar, Video, RefreshCcw, Info, Calculator, TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, CartesianGrid, AreaChart, Area
} from 'recharts';
import { kpi } from '../mock/kpi';

const KPIStats: React.FC = () => {
  const [calcValue, setCalcValue] = useState<string>('450000');

  const calculateBonus = (val: string) => {
    const amount = parseFloat(val) || 0;
    if (amount <= 300000) return Math.round(amount * 0.03);
    return Math.round(amount * 0.05);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="page-title mb-0">KPI статистика</h1>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl border border-gray-100 shadow-sm">
             <Calendar className="w-5 h-5 text-brand-purple" />
             <span className="text-sm font-bold text-brand-primary">Период: Этот месяц</span>
           </div>
           <div className="flex p-1 bg-gray-100 rounded-xl">
             <button className="px-5 py-1.5 text-xs font-bold text-brand-secondary">Неделя</button>
             <button className="px-5 py-1.5 bg-white text-brand-purple rounded-lg text-xs font-bold shadow-sm">Месяц</button>
             <button className="px-5 py-1.5 text-xs font-bold text-brand-secondary">Квартал</button>
           </div>
           <div className="text-sm font-bold text-brand-secondary px-4 py-2 bg-white rounded-xl border border-gray-100 shadow-sm">
             01 – 31 мая 2025
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Video Reviews Card */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
           <div className="flex items-start justify-between mb-8">
              <div className="flex gap-4">
                 <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center">
                    <Video className="w-8 h-8 text-brand-purple" />
                 </div>
                 <div>
                    <h3 className="text-base font-bold text-brand-primary">Видеоотзывы студентов</h3>
                    <p className="text-[11px] text-brand-secondary font-medium">Собрано видеоотзывов за период</p>
                 </div>
              </div>
           </div>
           <div className="flex items-end gap-10 mb-8">
              <div>
                 <div className="text-5xl font-black text-brand-primary mb-2">{kpi.reviews.total}</div>
                 <div className="flex items-center gap-1.5 text-green-500 font-bold text-sm">
                   <TrendingUp className="w-4 h-4" /> {kpi.reviews.growth} к прошлому месяцу
                 </div>
              </div>
              <div className="flex-1 h-24">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={kpi.reviews.daily}>
                       <Bar dataKey="count" fill="#6B4EFF" radius={[4, 4, 0, 0]} />
                    </BarChart>
                 </ResponsiveContainer>
                 <div className="text-center text-[10px] font-bold text-brand-secondary uppercase mt-2">По дням (май)</div>
              </div>
           </div>
        </div>

        {/* Renewals Card */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
           <div className="flex items-start justify-between mb-8">
              <div className="flex gap-4">
                 <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
                    <RefreshCcw className="w-8 h-8 text-green-500" />
                 </div>
                 <div>
                    <h3 className="text-base font-bold text-brand-primary">Продления студентов</h3>
                    <p className="text-[11px] text-brand-secondary font-medium">Сумма продлений и начисленный бонус</p>
                 </div>
              </div>
              <button className="text-[10px] font-black text-brand-purple border-b border-brand-purple border-dashed">Правила начисления бонуса</button>
           </div>
           <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                 <div className="text-[10px] text-brand-secondary font-bold uppercase mb-1">Сумма продлений</div>
                 <div className="text-2xl font-black text-brand-primary">{kpi.renewals.amount.toLocaleString()} тг</div>
              </div>
              <div>
                 <div className="text-[10px] text-brand-secondary font-bold uppercase mb-1">Ваш бонус</div>
                 <div className="text-2xl font-black text-green-600">{kpi.renewals.bonus.toLocaleString()} тг</div>
              </div>
           </div>
           <div className="relative pt-6">
              <div className="h-2 bg-gray-100 rounded-full w-full overflow-hidden">
                <div
                  className="h-full bg-brand-purple rounded-full transition-all duration-1000"
                  style={{ width: `${(kpi.renewals.amount / 500000) * 100}%` }}
                />
              </div>
              <div
                className="absolute top-4 flex flex-col items-center"
                style={{ left: `${(300000 / 500000) * 100}%` }}
              >
                <div className="w-[1px] h-4 bg-brand-purple" />
                <span className="text-[9px] font-black text-brand-purple mt-1 whitespace-nowrap">300 000 тг (порог 3%)</span>
              </div>
              <div className="flex justify-between mt-8 text-[10px] font-bold text-brand-secondary">
                 <span>0 тг</span>
                 <span>{kpi.renewals.amount.toLocaleString()} тг</span>
              </div>
              <p className="text-[10px] text-brand-secondary font-medium mt-4 text-center">Свыше 300 000 тг применяется ставка 5%</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
         {/* Dynamics Line Chart */}
         <div className="xl:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-8">
               <TrendingUp className="w-5 h-5 text-brand-purple" />
               <h3 className="font-bold text-brand-primary">Динамика продлений</h3>
            </div>
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={kpi.renewals.history}>
                    <defs>
                      <linearGradient id="colorRenew" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6B4EFF" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#6B4EFF" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis
                      dataKey="date"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#6B7280', fontSize: 10, fontWeight: 600 }}
                      dy={10}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#6B7280', fontSize: 10, fontWeight: 600 }}
                      tickFormatter={(value) => `${value/1000}k`}
                    />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                    <Area type="monotone" dataKey="amount" stroke="#6B4EFF" strokeWidth={3} fillOpacity={1} fill="url(#colorRenew)" />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div className="w-3 h-3 rounded-full bg-brand-purple" />
              <span className="text-[10px] font-bold text-brand-secondary uppercase">Сумма продлений, тг</span>
            </div>
         </div>

         {/* Calculator */}
         <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
               <Calculator className="w-5 h-5 text-brand-purple" />
               <h3 className="font-bold text-brand-primary">Калькулятор дохода</h3>
            </div>
            <div className="space-y-6 flex-1">
               <div>
                  <label className="text-[10px] font-bold text-brand-secondary uppercase mb-2 block">Сумма продлений, тг</label>
                  <input
                    type="number"
                    value={calcValue}
                    onChange={(e) => setCalcValue(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 text-base font-black text-brand-primary focus:ring-2 focus:ring-brand-purple/20 transition-all"
                  />
               </div>
               <div className="p-6 bg-green-50 rounded-2xl text-center">
                  <div className="text-[10px] font-bold text-green-600 uppercase mb-2">Ваш бонус:</div>
                  <div className="text-3xl font-black text-green-600">{calculateBonus(calcValue).toLocaleString()} тг</div>
               </div>
               <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-medium text-brand-secondary">
                    <div className="w-1 h-1 rounded-full bg-gray-300" /> до 300 000 тг применяется 3%
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-medium text-brand-secondary">
                    <div className="w-1 h-1 rounded-full bg-gray-300" /> свыше 300 000 тг применяется 5%
                  </div>
               </div>
            </div>
         </div>

         {/* Structure Donut */}
         <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col">
            <div className="p-4 bg-blue-50 rounded-2xl flex gap-3 mb-6">
               <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />
               <p className="text-[10px] text-blue-600 font-medium leading-relaxed">
                 Продления добавляются автоматически сразу после оплаты.
               </p>
            </div>
            <h3 className="text-sm font-bold text-brand-primary mb-4">Структура KPI за период</h3>
            <div className="flex-1 h-32 relative">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={kpi.structure}
                      innerRadius={45}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {kpi.structure.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
               </ResponsiveContainer>
               <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                  <div className="text-lg font-black text-brand-primary">366</div>
                  <div className="text-[8px] font-bold text-brand-secondary uppercase">всего</div>
               </div>
            </div>
            <div className="mt-6 space-y-3">
               {kpi.structure.map((item) => (
                 <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                       <span className="text-[10px] font-bold text-brand-secondary">{item.name}</span>
                    </div>
                    <span className="text-[10px] font-black text-brand-primary">{item.value}%</span>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default KPIStats;
