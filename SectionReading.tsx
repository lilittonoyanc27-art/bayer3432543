import React, { useState } from 'react';
import { SHORT_TEXTS } from './data';
import { Dialect } from './types';
import { speakSpanishText } from './soundUtils';
import { BookOpen, Volume2, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

interface SectionReadingProps {
  dialect: Dialect;
  onSelectWordToPractice: (text: string) => void;
}

export const SectionReading: React.FC<SectionReadingProps> = ({
  dialect,
  onSelectWordToPractice,
}) => {
  const [activeTextId, setActiveTextId] = useState<string>(SHORT_TEXTS[0].id);

  const activeText = SHORT_TEXTS.find((t) => t.id === activeTextId) || SHORT_TEXTS[0];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold w-max mb-2">
          <BookOpen className="w-3.5 h-3.5 text-orange-500" />
          <span>Короткие связные тексты уровня A1</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Чтение текста вслух
        </h2>
        <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
          Слушайте правильное прочтение текста диктором, тренируйте интонацию и паузы, а затем прочитайте текст вслух для полноценного анализа!
        </p>
      </div>

      {/* Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-300">
        {SHORT_TEXTS.map((t) => {
          const isActive = t.id === activeTextId;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTextId(t.id)}
              className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all border ${
                isActive
                  ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200 shadow-2xs'
              }`}
            >
              <span>{t.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Text Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-xl font-black text-slate-900">{activeText.title}</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => speakSpanishText(activeText.fullSpanish, 0.85, dialect)}
              className="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Volume2 className="w-4 h-4" />
              <span>Прослушать весь текст</span>
            </button>
          </div>
        </div>

        {/* Full Text Display */}
        <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 leading-relaxed text-xl sm:text-2xl font-serif text-slate-900 tracking-wide break-words max-w-full overflow-hidden">
          {activeText.fullSpanish}
        </div>

        {/* Sentence by Sentence breakdown */}
        <div className="space-y-3">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Чтение по предложениям:
          </h4>
          <div className="space-y-2">
            {activeText.sentences.map((sentence, idx) => (
              <div
                key={idx}
                className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3 text-sm font-semibold text-slate-800 break-words max-w-full overflow-hidden"
              >
                <span>
                  <strong className="text-orange-600 mr-2">{idx + 1}.</strong>
                  {sentence}
                </span>

                <button
                  onClick={() => speakSpanishText(sentence, 0.8, dialect)}
                  className="p-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shrink-0 transition-all shadow-2xs"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Difficult words checklist */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-orange-600 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>Сложные фонетические точки в этом тексте:</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {activeText.difficultWords.map((word, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 font-bold shadow-2xs"
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={() => onSelectWordToPractice(activeText.fullSpanish)}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-200 transition-all"
          >
            <span>Прочитать текст вслух в тренажере</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
