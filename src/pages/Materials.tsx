import React from 'react';
import { Search, ChevronDown, FileText, Target, Video, CheckCircle2, Download, CloudUpload, MoreHorizontal, Info } from 'lucide-react';
import { materials } from '../mock/materials';

const Materials: React.FC = () => {
  return (
    <div>
      <h1 className="page-title">Материалы</h1>

      <div className="flex flex-wrap items-center gap-4 mb-10">
        <div className="flex items-center gap-3 px-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm min-w-[180px]">
          <span className="text-sm font-medium text-brand-primary">Уровень: A0</span>
          <ChevronDown className="w-4 h-4 text-brand-secondary ml-auto" />
        </div>

        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-secondary" />
          <input
            type="text"
            placeholder="Поиск материала"
            className="w-full pl-12 pr-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/20 transition-all text-sm"
          />
        </div>

        <div className="flex p-1 bg-gray-100 rounded-xl">
           {['A0', 'A1', 'A2', 'B1'].map(lvl => (
             <button key={lvl} className={`px-5 py-1.5 rounded-lg text-xs font-bold transition-all ${lvl === 'A0' ? 'bg-brand-purple text-white shadow-md' : 'text-brand-secondary hover:text-brand-primary'}`}>
               {lvl}
             </button>
           ))}
        </div>

        <div className="flex items-center gap-3 px-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm min-w-[150px]">
          <span className="text-sm font-medium text-brand-primary">Сортировка</span>
          <ChevronDown className="w-4 h-4 text-brand-secondary ml-auto" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Program */}
        <div className="lg:col-span-2 space-y-8">
           <div className="mb-8">
              <h2 className="text-xl font-bold text-brand-primary mb-1">Программа уровня A0</h2>
              <p className="text-sm text-brand-secondary font-medium">Готовая программа с материалами на 5 недель обучения</p>
           </div>

           <div className="space-y-4">
             {materials.map((m) => (
               <div key={m.id} className="bg-white rounded-3xl p-6 border border-gray-50 shadow-sm hover:shadow-md transition-all group flex items-center gap-6 cursor-pointer">
                  <div className="w-16 h-16 rounded-full bg-brand-light flex items-center justify-center text-brand-purple font-black text-2xl flex-shrink-0">
                    {m.week}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base font-bold text-brand-primary group-hover:text-brand-purple transition-colors mb-1">{m.topic}</h4>
                    <p className="text-xs text-brand-secondary font-medium leading-relaxed max-w-lg">{m.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col items-center gap-1">
                      <FileText className="w-4 h-4 text-brand-secondary" />
                      <span className="px-1.5 bg-gray-100 rounded text-[9px] font-bold text-brand-secondary">{m.grammar}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Target className="w-4 h-4 text-brand-secondary" />
                      <span className="px-1.5 bg-gray-100 rounded text-[9px] font-bold text-brand-secondary">{m.result}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Video className="w-4 h-4 text-brand-secondary" />
                      <span className="px-1.5 bg-gray-100 rounded text-[9px] font-bold text-brand-secondary">{m.online1}</span>
                    </div>
                    <button className="px-3 py-1.5 border border-brand-purple text-brand-purple text-[10px] font-black rounded-lg hover:bg-brand-light transition-colors">+5</button>
                    <ChevronDown className="w-5 h-5 text-gray-300 group-hover:text-brand-purple transition-colors -rotate-90" />
                  </div>
               </div>
             ))}
           </div>

           <div className="pt-10 flex flex-wrap gap-8 opacity-50 border-t border-gray-100">
              <div className="flex items-center gap-2 text-[10px] font-bold text-brand-secondary uppercase">
                <FileText className="w-4 h-4" /> Грамматика
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-brand-secondary uppercase">
                <Target className="w-4 h-4" /> Результат
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-brand-secondary uppercase">
                <Video className="w-4 h-4" /> Онлайн урок
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-brand-secondary uppercase">
                <CheckCircle2 className="w-4 h-4" /> Домашнее задание
              </div>
           </div>
        </div>

        {/* Right Column: Personal Library */}
        <div className="space-y-8">
           <div>
              <h2 className="text-xl font-bold text-brand-primary mb-1">Личная база</h2>
              <p className="text-sm text-brand-secondary font-medium">Ваши материалы, доступные только вам</p>
           </div>

           <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-gray-200 flex flex-col items-center text-center group cursor-pointer hover:border-brand-purple hover:bg-brand-light/10 transition-all">
              <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-brand-light transition-colors">
                <CloudUpload className="w-8 h-8 text-brand-secondary group-hover:text-brand-purple transition-colors" />
              </div>
              <p className="text-sm font-bold text-brand-primary mb-2">Перетащите файл сюда или нажмите кнопку ниже</p>
              <button className="px-6 py-2.5 bg-brand-purple text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-purple/20 mb-4 hover:opacity-90">Загрузить материал</button>
              <p className="text-[10px] text-brand-secondary font-medium max-w-[200px]">Поддерживаются файлы: PDF, DOCX, PPTX, MP4, MP3, ZIP. Макс. размер: 100 МБ</p>
           </div>

           <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-brand-primary">Мои материалы <span className="text-brand-secondary ml-1">3</span></h3>
                <button className="text-xs font-bold text-brand-purple hover:underline">Все материалы →</button>
              </div>

              <div className="space-y-3">
                 {[
                   { name: "Септики — краткое объяснение.pdf", tags: ["A2", "Грамматика"], date: "12 мая 2025", type: "pdf" },
                   { name: "Speaking prompts A2", tags: ["A2", "Speaking Club"], date: "7 мая 2025", type: "doc" },
                   { name: "Quizlet A0", tags: ["A0", "Лексика"], date: "2 мая 2025", type: "green" }
                 ].map((file, idx) => (
                   <div key={idx} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 group cursor-pointer hover:border-brand-purple transition-all">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        file.type === 'pdf' ? 'bg-red-50 text-red-500' :
                        file.type === 'doc' ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-500'
                      }`}>
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                         <div className="text-[13px] font-bold text-brand-primary truncate mb-1">{file.name}</div>
                         <div className="flex items-center gap-2">
                           {file.tags.map(t => <span key={t} className="px-2 py-0.5 bg-gray-50 rounded text-[9px] font-black text-brand-secondary uppercase">{t}</span>)}
                           <span className="text-[9px] font-medium text-brand-secondary ml-auto">{file.date}</span>
                         </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 text-brand-secondary hover:text-brand-purple"><Download className="w-4 h-4" /></button>
                        <button className="p-1.5 text-brand-secondary hover:text-brand-purple"><MoreHorizontal className="w-4 h-4" /></button>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="p-6 bg-brand-light/30 rounded-3xl border border-brand-purple/10 flex gap-4">
              <Info className="w-5 h-5 text-brand-info flex-shrink-0" />
              <p className="text-[11px] text-brand-secondary font-medium leading-relaxed">
                Загруженные преподавателем материалы сохраняются в личной базе и доступны для повторного использования в любое время.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Materials;
