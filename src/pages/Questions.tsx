import React, { useState } from 'react';
import { Search, ChevronDown, GraduationCap, Paperclip, Send, FileText, Download, Info } from 'lucide-react';
import { questions } from '../mock/questions';

const Questions: React.FC = () => {
  const [selectedId, setSelectedId] = useState(1);
  const selectedQuestion = questions.find(q => q.id === selectedId) || questions[0];

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title mb-1">Вопросы студентов</h1>
          <div className="flex items-center gap-4">
            <div className="flex p-1 bg-gray-100 rounded-xl w-fit">
              <button className="px-4 py-1.5 bg-white text-brand-purple rounded-lg text-[13px] font-bold shadow-sm">
                Академические вопросы
              </button>
              <button className="px-4 py-1.5 text-brand-secondary rounded-lg text-[13px] font-bold hover:bg-white/50 transition-colors">
                Материалы и темы
              </button>
            </div>
            <div className="flex items-center gap-2 px-4 py-1.5 bg-brand-light rounded-xl border border-brand-purple/10">
              <GraduationCap className="w-4 h-4 text-brand-purple" />
              <span className="text-[13px] font-bold text-brand-purple">Только академическая часть</span>
              <div className="w-8 h-4 bg-brand-purple rounded-full relative ml-2">
                <div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Left Panel: List */}
        <div className="w-[400px] border-r border-gray-100 flex flex-col">
          <div className="p-6 border-b border-gray-50 flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary" />
              <input
                type="text"
                placeholder="Поиск по вопросам"
                className="w-full pl-9 pr-4 py-2 bg-gray-50 border-none rounded-xl text-xs focus:ring-2 focus:ring-brand-purple/20 transition-all"
              />
            </div>
            <button className="px-3 py-2 bg-gray-50 rounded-xl text-[10px] font-bold text-brand-secondary uppercase flex items-center gap-2">
              Статус: Все <ChevronDown className="w-3 h-3" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
            {questions.map((q) => (
              <button
                key={q.id}
                onClick={() => setSelectedId(q.id)}
                className={`w-full p-6 text-left transition-all relative ${selectedId === q.id ? 'bg-brand-light/50 border-l-4 border-brand-purple' : 'hover:bg-gray-50'}`}
              >
                {q.id === 1 && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-brand-info rounded-full" />}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${q.studentName}`} alt="Avatar" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-brand-primary">{q.studentName}</div>
                      <div className="text-[10px] text-brand-secondary font-bold uppercase">{q.studentPhone} • {q.level}</div>
                    </div>
                  </div>
                  <div className="text-[10px] font-bold text-brand-secondary">{q.time}</div>
                </div>
                <div className="flex items-center gap-2 mb-2">
                   <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${
                     q.status === 'Новый' ? 'bg-blue-50 text-blue-600' :
                     q.status === 'В работе' ? 'bg-yellow-50 text-yellow-600' : 'bg-green-50 text-green-600'
                   }`}>
                     {q.status}
                   </span>
                </div>
                <div className="text-[12px] text-brand-secondary line-clamp-1">{q.message}</div>
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-gray-50 flex items-center justify-between text-[10px] font-bold text-brand-secondary">
             <span>Показано 1–2 из 12</span>
             <div className="flex gap-2">
                <button className="px-2 py-1 bg-gray-50 rounded-md">Пред.</button>
                <button className="px-2 py-1 bg-brand-purple text-white rounded-md">1</button>
                <button className="px-2 py-1 bg-gray-50 rounded-md">2</button>
                <button className="px-2 py-1 bg-gray-50 rounded-md">След.</button>
             </div>
          </div>
        </div>

        {/* Right Panel: Chat */}
        <div className="flex-1 flex flex-col bg-gray-50/30">
          <div className="p-6 bg-white border-b border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedQuestion.studentName}`} alt="Avatar" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-base font-bold text-brand-primary">{selectedQuestion.studentName}</span>
                  <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${
                     selectedQuestion.status === 'Новый' ? 'bg-blue-50 text-blue-600' :
                     selectedQuestion.status === 'В работе' ? 'bg-yellow-50 text-yellow-600' : 'bg-green-50 text-green-600'
                   }`}>
                     {selectedQuestion.status}
                   </span>
                </div>
                <div className="text-[11px] text-brand-secondary font-bold uppercase">{selectedQuestion.studentPhone} • {selectedQuestion.level}</div>
              </div>
            </div>
            <div className="text-[11px] font-bold text-brand-secondary">{selectedQuestion.time}</div>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            <div className="flex justify-center">
              <span className="px-4 py-1 bg-white rounded-full text-[10px] font-bold text-brand-secondary shadow-sm border border-gray-100">Сегодня</span>
            </div>

            {selectedQuestion.messages?.map((m, idx) => (
              <div key={idx} className={`flex ${m.sender === 'teacher' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-4 rounded-2xl shadow-sm relative ${
                  m.sender === 'teacher' ? 'bg-brand-light text-brand-primary' : 'bg-white text-brand-primary border border-gray-100'
                }`}>
                  <p className="text-sm leading-relaxed">{m.text}</p>
                  <div className={`text-[9px] font-bold text-brand-secondary mt-2 flex items-center gap-1 ${m.sender === 'teacher' ? 'justify-end' : ''}`}>
                    {m.time} {m.sender === 'teacher' && <span className="text-brand-purple">✓✓</span>}
                  </div>
                </div>
              </div>
            ))}

            {selectedQuestion.materials && (
               <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-brand-secondary font-bold text-[10px] uppercase">
                    <Paperclip className="w-3.5 h-3.5" /> Прикрепленные материалы
                  </div>
                  {selectedQuestion.materials.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                          <FileText className="w-6 h-6 text-red-500" />
                        </div>
                        <div>
                          <div className="text-[13px] font-bold text-brand-primary">{file.name}</div>
                          <div className="text-[10px] text-brand-secondary font-medium">{file.size}</div>
                        </div>
                      </div>
                      <button className="p-2 text-brand-purple hover:bg-brand-light rounded-lg transition-colors">
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
               </div>
            )}

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
               <div className="flex items-center gap-2 text-brand-secondary font-bold text-[10px] uppercase mb-3">
                 <Info className="w-3.5 h-3.5" /> Тема: {selectedQuestion.topic}
               </div>
               <div className="p-4 bg-brand-light/30 rounded-xl border border-brand-purple/10">
                  <div className="text-[13px] font-bold text-brand-primary mb-1">Раздел: Грамматика</div>
                  <div className="text-[11px] text-brand-secondary font-medium">Основной материал для подготовки к уроку.</div>
               </div>
            </div>
          </div>

          <div className="p-6 bg-white border-t border-gray-50">
            <div className="relative mb-2">
              <input
                type="text"
                placeholder="Напишите ответ студенту..."
                className="w-full pl-6 pr-24 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-brand-purple/20 transition-all shadow-inner"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <button className="p-2 text-brand-secondary hover:text-brand-purple transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button className="p-2 bg-brand-purple text-white rounded-xl shadow-lg shadow-brand-purple/20 hover:opacity-90 transition-all">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
            <p className="text-[10px] text-brand-secondary font-medium text-center">Ответ будет виден только в рамках академических вопросов</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Questions;
