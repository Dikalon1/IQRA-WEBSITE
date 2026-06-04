import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CalendarCheck, Phone, Calendar as CalendarIcon, Target,
  ChevronRight, TrendingUp
} from 'lucide-react';
import {
  ResponsiveContainer, PieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area
} from 'recharts';
import { students } from '../mock/students';

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const student = students.find(s => s.id === Number(id)) || students[0];

  const attendanceData = [
    { name: 'Present', value: 87 },
    { name: 'Absent', value: 13 },
  ];

  const skillData = [
    { subject: 'Слушание', A: 80, fullMark: 100 },
    { subject: 'Лексика', A: 75, fullMark: 100 },
    { subject: 'Словарный запас', A: 65, fullMark: 100 },
    { subject: 'Грамматика', A: 70, fullMark: 100 },
    { subject: 'Чтение', A: 85, fullMark: 100 },
  ];

  const progressData = [
    { month: "Декабрь '24", value: 35 },
    { month: "Январь '25", value: 50 },
    { month: "Февраль '25", value: 62 },
    { month: "Март '25", value: 68 },
    { month: "Апрель '25", value: 75 },
    { month: "Май '25", value: 82 },
    { month: "Июнь '25", value: 87 },
  ];

  const history = [
    { date: '02.06', type: 'Урок', icon: CalendarIcon },
    { date: '31.05', type: 'Созвон', icon: Phone },
    { date: '29.05', type: 'Урок', icon: CalendarIcon },
    { date: '26.05', type: 'Созвон', icon: Phone },
    { date: '24.05', type: 'Урок', icon: CalendarIcon },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center gap-2 mb-6 text-sm">
        <Link to="/students" className="text-brand-secondary hover:text-brand-purple">Список студентов</Link>
        <ChevronRight className="w-4 h-4 text-brand-secondary" />
        <span className="text-brand-primary font-bold">{student.name}</span>
      </div>

      {/* Header Card */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8">
        <div className="flex items-start justify-between mb-8">
          <div className="flex gap-6">
            <div className="w-20 h-20 rounded-full border-4 border-white shadow-md overflow-hidden bg-gray-100">
               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} alt="Avatar" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-brand-primary mb-3">{student.name}</h1>
              <div className="flex flex-wrap gap-2">
                <div className="px-4 py-1.5 bg-gray-50 rounded-full text-[13px] font-medium text-brand-secondary border border-gray-100">
                  Номер: <span className="text-brand-primary font-bold">**** {student.phone}</span>
                </div>
                <div className="px-4 py-1.5 bg-gray-50 rounded-full text-[13px] font-medium text-brand-secondary border border-gray-100">
                  Пакет обучения: <span className="text-brand-primary font-bold">{student.type}</span>
                </div>
                <div className="px-4 py-1.5 bg-gray-50 rounded-full text-[13px] font-medium text-brand-secondary border border-gray-100">
                  Вид обучения: <span className="text-brand-primary font-bold">{student.format}</span>
                </div>
                <button className="px-4 py-1.5 bg-brand-purple text-white rounded-full text-[13px] font-bold shadow-lg shadow-brand-purple/20">
                  Активен
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 p-1 bg-gray-50 rounded-2xl w-fit">
          <button className="px-6 py-2 bg-white rounded-xl shadow-sm text-sm font-bold text-brand-purple flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-brand-purple" /> Активен
          </button>
          <button className="px-6 py-2 rounded-xl text-sm font-bold text-brand-secondary flex items-center gap-2 hover:bg-gray-100 transition-colors">
            <div className="w-2 h-2 rounded-full bg-yellow-400" /> Заморозка
          </button>
          <button className="px-6 py-2 rounded-xl text-sm font-bold text-brand-secondary flex items-center gap-2 hover:bg-gray-100 transition-colors">
            <div className="w-2 h-2 rounded-full bg-red-500" /> Просит возврат
          </button>
          <button className="px-6 py-2 rounded-xl text-sm font-bold text-brand-secondary flex items-center gap-2 hover:bg-gray-100 transition-colors">
            <div className="w-2 h-2 rounded-full bg-gray-400" /> Ушел на возврат
          </button>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* History Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <CalendarCheck className="w-5 h-5 text-brand-purple" />
            <h3 className="font-bold text-brand-primary">История касаний</h3>
          </div>
          <div className="space-y-4">
            {history.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div className="text-sm font-bold text-brand-primary">{item.date}</div>
                <div className="flex items-center gap-3">
                  <item.icon className="w-4 h-4 text-brand-secondary" />
                  <span className="text-sm font-medium text-brand-secondary">{item.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <CalendarIcon className="w-5 h-5 text-brand-purple" />
            <h3 className="font-bold text-brand-primary">Посещение занятий</h3>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={attendanceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={0}
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill="#6B4EFF" />
                    <Cell fill="#EEF2FF" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
              <div className="text-2xl font-bold text-brand-primary">87%</div>
              <div className="text-[10px] font-bold text-brand-secondary uppercase">посещаемость</div>
            </div>
            <div className="text-sm font-bold text-brand-secondary mt-4">26 из 30 занятий</div>
          </div>
        </div>

        {/* Radar Skills Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col">
          <div className="flex items-center gap-3 mb-2">
            <Target className="w-5 h-5 text-brand-purple" />
            <h3 className="font-bold text-brand-primary">Радар навыков</h3>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>
                <PolarGrid stroke="#F3F4F6" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6B7280', fontSize: 10, fontWeight: 600 }} />
                <Radar
                  name="Skills"
                  dataKey="A"
                  stroke="#6B4EFF"
                  fill="#6B4EFF"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Progress Line Chart */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-brand-purple" />
            <h3 className="font-bold text-brand-primary">Прогресс по таймлайну</h3>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={progressData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6B4EFF" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#6B4EFF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
                dy={15}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                formatter={(value: any) => [`${value}%`, 'Прогресс']}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#6B4EFF"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorValue)"
                label={{ position: 'top', fill: '#6B4EFF', fontSize: 12, fontWeight: 700, formatter: (val: any) => `${val}%` }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
