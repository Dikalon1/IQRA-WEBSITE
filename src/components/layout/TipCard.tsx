import React, { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';

const tips = [
  "Поощряйте студентов говорить больше, задавая открытые вопросы.",
  "Используйте визуальные материалы для лучшего запоминания слов.",
  "Регулярно давайте обратную связь, чтобы студент видел свой прогресс."
];

const TipCard: React.FC = () => {
  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white/10 rounded-xl p-4 mt-auto">
      <div className="flex items-center gap-2 mb-2">
        <Lightbulb className="w-5 h-5 text-yellow-400" />
        <span className="text-white font-semibold text-sm">Полезный совет</span>
      </div>
      <p className="text-white/80 text-xs leading-relaxed min-h-[48px]">
        {tips[currentTip]}
      </p>
      <div className="flex gap-1.5 mt-3">
        {tips.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              i === currentTip ? 'bg-white' : 'bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TipCard;
