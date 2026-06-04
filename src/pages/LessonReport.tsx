import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { CheckCircle2, Info, Paperclip, Save, Send, FileText } from 'lucide-react';

interface AppContextType {
  collapsed: boolean;
}

const LessonReport: React.FC = () => {
  const { collapsed } = useOutletContext<AppContextType>();

  const [form, setForm] = useState({
    attendance: 'present',
    activity: 4,
    grammar: 3,
    strengths: '',
    difficulties: '',
    homework: '',
    comment: ''
  });

  const checklist = [
    { label: 'Посещение', checked: !!form.attendance },
    { label: 'Активность', checked: !!form.activity },
    { label: 'Грамматика', checked: !!form.grammar },
    { label: 'Что получилось хорошо', checked: form.strengths.length > 10 },
    { label: 'Что вызвало трудности', checked: form.difficulties.length > 10 },
    { label: 'Домашнее задание', checked: form.homework.length > 5 }
  ];

  return (
    <div className="pb-32">
      <div className="mb-10">
        <h1 className="page-title mb-1">Отчет после урока</h1>
        <p className="text-sm text-brand-secondary font-medium">После завершения урока преподаватель заполняет краткий отчет по студенту</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-10">
         {[
           { label: 'Студент', value: 'Аружан Сейтова' },
           { label: 'Уровень', value: 'A2' },
           { label: 'Поток', value: '67' },
           { label: 'Дата', value: '02 июня 2025' },
           { label: 'Время', value: '19:00 – 20:00' },
           { label: 'Формат', value: 'Индивидуальный урок' }
         ].map((chip) => (
           <div key={chip.label} className="px-5 py-2 bg-white rounded-full border border-gray-100 shadow-sm text-xs font-medium">
             <span className="text-brand-secondary mr-2">{chip.label}:</span>
             <span className="text-brand-primary font-bold">{chip.value}</span>
           </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Main Form */}
        <div className="lg:col-span-3 bg-white rounded-[32px] p-10 shadow-sm border border-gray-100 space-y-12">
           {/* Section 1: Attendance */}
           <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-brand-purple font-black">1</div>
                <div>
                   <h3 className="text-base font-bold text-brand-primary">Посещение</h3>
                   <p className="text-[11px] text-brand-secondary font-medium">Отметьте статус посещения урока</p>
                </div>
              </div>
              <div className="flex gap-4">
                 {[
                   { id: 'present', label: 'Присутствовал', icon: '✓' },
                   { id: 'late', label: 'Опоздал', icon: '⏱' },
                   { id: 'absent', label: 'Отсутствовал', icon: '👤' }
                 ].map((opt) => (
                   <button
                    key={opt.id}
                    onClick={() => setForm({...form, attendance: opt.id})}
                    className={`flex-1 py-4 rounded-2xl border-2 font-bold text-sm transition-all flex items-center justify-center gap-3 ${
                      form.attendance === opt.id ? 'bg-brand-purple border-brand-purple text-white shadow-lg shadow-brand-purple/20' : 'bg-white border-gray-50 text-brand-secondary hover:border-brand-purple/30'
                    }`}
                   >
                     <span className="text-lg">{opt.icon}</span> {opt.label}
                   </button>
                 ))}
              </div>
           </section>

           {/* Section 2 & 3: Activity & Grammar */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-brand-purple font-black">2</div>
                  <div>
                    <h3 className="text-base font-bold text-brand-primary">Активность</h3>
                    <p className="text-[11px] text-brand-secondary font-medium">Оцените активность на уроке</p>
                  </div>
                </div>
                <div className="flex justify-between items-center bg-gray-50 p-2 rounded-2xl">
                   {[1, 2, 3, 4, 5].map((num) => (
                     <button
                      key={num}
                      onClick={() => setForm({...form, activity: num})}
                      className={`w-12 h-12 rounded-xl font-black text-base transition-all ${
                        form.activity === num ? 'bg-brand-purple text-white shadow-md' : 'text-brand-secondary hover:bg-white hover:text-brand-purple'
                      }`}
                     >
                       {num}
                     </button>
                   ))}
                </div>
                <div className="flex justify-between mt-3 text-[10px] font-bold text-brand-secondary uppercase px-1">
                   <span>Низкая</span>
                   <span>Высокая</span>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-brand-purple font-black">3</div>
                  <div>
                    <h3 className="text-base font-bold text-brand-primary">Грамматика</h3>
                    <p className="text-[11px] text-brand-secondary font-medium">Понимание и использование</p>
                  </div>
                </div>
                <div className="flex justify-between items-center bg-gray-50 p-2 rounded-2xl">
                   {[1, 2, 3, 4, 5].map((num) => (
                     <button
                      key={num}
                      onClick={() => setForm({...form, grammar: num})}
                      className={`w-12 h-12 rounded-xl font-black text-base transition-all ${
                        form.grammar === num ? 'bg-brand-purple text-white shadow-md' : 'text-brand-secondary hover:bg-white hover:text-brand-purple'
                      }`}
                     >
                       {num}
                     </button>
                   ))}
                </div>
                <div className="flex justify-between mt-3 text-[10px] font-bold text-brand-secondary uppercase px-1">
                   <span>Слабо</span>
                   <span>Отлично</span>
                </div>
              </section>
           </div>

           {/* Section 4 & 5: Textareas */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-brand-purple font-black">4</div>
                  <h3 className="text-base font-bold text-brand-primary">Что получилось хорошо</h3>
                </div>
                <div className="relative">
                   <textarea
                    value={form.strengths}
                    onChange={(e) => setForm({...form, strengths: e.target.value})}
                    placeholder="Например: уверенно говорил на заданную тему..."
                    className="w-full h-32 p-5 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-brand-purple/20 transition-all resize-none"
                   />
                   <div className="absolute right-4 bottom-4 text-[10px] font-bold text-brand-secondary">{form.strengths.length}/500</div>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-brand-purple font-black">5</div>
                  <h3 className="text-base font-bold text-brand-primary">Что вызвало трудности</h3>
                </div>
                <div className="relative">
                   <textarea
                    value={form.difficulties}
                    onChange={(e) => setForm({...form, difficulties: e.target.value})}
                    placeholder="Например: путал времена Past Simple..."
                    className="w-full h-32 p-5 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-brand-purple/20 transition-all resize-none"
                   />
                   <div className="absolute right-4 bottom-4 text-[10px] font-bold text-brand-secondary">{form.difficulties.length}/500</div>
                </div>
              </section>
           </div>

           {/* Section 6: Homework */}
           <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-brand-purple font-black">6</div>
                <h3 className="text-base font-bold text-brand-primary">Домашнее задание</h3>
              </div>
              <div className="relative">
                 <input
                  type="text"
                  value={form.homework}
                  onChange={(e) => setForm({...form, homework: e.target.value})}
                  placeholder="Введите задание или прикрепите файл"
                  className="w-full pl-6 pr-40 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-brand-purple/20 transition-all shadow-inner"
                 />
                 <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-4">
                    <span className="text-[10px] font-bold text-brand-secondary">{form.homework.length}/300</span>
                    <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg text-[11px] font-bold text-brand-secondary hover:bg-white transition-colors">
                      <Paperclip className="w-3.5 h-3.5" /> Прикрепить файл
                    </button>
                 </div>
              </div>
           </section>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
           <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Info className="w-6 h-6 text-blue-500" />
                </div>
                <h3 className="text-sm font-bold text-brand-primary uppercase tracking-wider">Информация</h3>
              </div>
              <p className="text-xs text-brand-secondary font-medium leading-relaxed mb-8">
                После отправки отчет будет сохранен в истории студента и станет доступен куратору.
              </p>
              <div className="flex justify-center py-6 opacity-40">
                <FileText className="w-32 h-32 text-gray-200 stroke-1" />
              </div>
           </div>

           <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-brand-primary uppercase tracking-wider mb-6">Чек-лист отчета</h3>
              <p className="text-[11px] text-brand-secondary font-medium mb-6">Перед отправкой убедитесь, что вы заполнили все ключевые поля.</p>
              <div className="space-y-4">
                 {checklist.map((item) => (
                   <div key={item.label} className="flex items-center gap-3">
                      {item.checked ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-100" />
                      )}
                      <span className={`text-[13px] font-medium ${item.checked ? 'text-brand-primary' : 'text-brand-secondary'}`}>
                        {item.label}
                      </span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      <div className={`fixed bottom-0 right-0 p-8 bg-brand-background/80 backdrop-blur-md border-t border-gray-100 flex justify-end gap-4 z-50 transition-all duration-300 ${collapsed ? 'left-20' : 'left-[260px]'}`}>
         <button className="flex items-center gap-2 px-8 py-3.5 bg-white border border-brand-purple text-brand-purple rounded-2xl text-sm font-black hover:bg-brand-light transition-all">
           <Save className="w-5 h-5" /> Сохранить черновик
         </button>
         <button className="flex items-center gap-2 px-10 py-3.5 bg-brand-purple text-white rounded-2xl text-sm font-black shadow-xl shadow-brand-purple/20 hover:opacity-90 transition-all">
           <Send className="w-5 h-5" /> Отправить отчет
         </button>
      </div>
    </div>
  );
};

export default LessonReport;
