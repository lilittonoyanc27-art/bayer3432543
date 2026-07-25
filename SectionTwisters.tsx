import React, { useState } from 'react';
import { TONGUE_TWISTERS } from './data';
import { Dialect } from './types';
import { speakSpanishText } from './soundUtils';
import { Zap, Volume2, Sparkles, ArrowRight } from 'lucide-react';

interface SectionTwistersProps {
  dialect: Dialect;
  onSelectWordToPractice: (text: string) => void;
}

export const SectionTwisters: React.FC<SectionTwistersProps> = ({
  dialect,
  onSelectWordToPractice,
}) => {
  const [activeTwisterId, setActiveTwisterId] = useState<string>(TONGUE_TWISTERS[0].id);

  const activeTwister = TONGUE_TWISTERS.find((t) => t.id === activeTwisterId) || TONGUE_TWISTERS[0];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold w-max mb-2">
          <Zap className="w-3.5 h-3.5 text-orange-500" />
          <span>Испанские скороговорки (Trabalenguas)</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Тренировка скорости и четкости артикуляции
        </h2>
        <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
          Скороговорки помогают довести произношение сложных испанских звуков (R/RR, J, CH) до автоматизма. Пробуйте сначала медленно, а затем всё быстрее!
        </p>
      </div>

      {/* Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-300">
        {TONGUE_TWISTERS.map((t) => {
          const isActive = t.id === activeTwisterId;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTwisterId(t.id)}
              className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all border ${
                isActive
                  ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200 shadow-2xs'
              }`}
            >
              <span>Звук {t.targetSound}</span>
              <span className={`text-xs ml-1 font-medium ${isActive ? 'text-white/70' : 'text-slate-400'}`}>({t.title})</span>
            </button>
          );
        })}
      </div>

      {/* Active Twister Box */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="text-center py-8 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2 overflow-hidden">
          <div className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-sans break-words max-w-full leading-snug">
            {activeTwister.spanish}
          </div>
          <div className="text-xs font-bold text-orange-600 break-words max-w-full">
            [{activeTwister.transcriptionRu}]
          </div>
        </div>

        {/* Tip Box */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-orange-600 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>Совет по произношению:</span>
          </div>
          <p className="text-sm text-slate-800 leading-relaxed font-semibold">
            {activeTwister.phoneticTipRu}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              onClick={() => speakSpanishText(activeTwister.spanish, 0.9, dialect)}
              className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md shadow-orange-200"
            >
              <Volume2 className="w-4 h-4" />
              <span>Быстро</span>
            </button>
            <button
              onClick={() => speakSpanishText(activeTwister.spanish, 0.5, dialect)}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200 transition-all"
            >
              <span>🐢 Медленно</span>
            </button>
          </div>

          <button
            onClick={() => onSelectWordToPractice(activeTwister.spanish)}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-200 transition-all"
          >
            <span>Произнести вслух в тренажере</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
