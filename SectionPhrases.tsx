import React, { useState } from 'react';
import { PHRASES_A1 } from './data';
import { Dialect } from './types';
import { speakSpanishText } from './soundUtils';
import { MessageSquare, Volume2, Sparkles, ArrowRight, Layers } from 'lucide-react';

interface SectionPhrasesProps {
  dialect: Dialect;
  onSelectWordToPractice: (phrase: string) => void;
}

export const SectionPhrases: React.FC<SectionPhrasesProps> = ({
  dialect,
  onSelectWordToPractice,
}) => {
  const [activePhraseId, setActivePhraseId] = useState<string>(PHRASES_A1[0].id);
  const [chunkMode, setChunkMode] = useState<boolean>(true);

  const activePhrase = PHRASES_A1.find((p) => p.id === activePhraseId) || PHRASES_A1[0];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold w-max mb-2">
          <MessageSquare className="w-3.5 h-3.5 text-orange-500" />
          <span>Связная испанская речь уровня A1</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Простые фразы и упражнение «Читай по частям»
        </h2>
        <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
          Тренируйте правильное связывание слов, ударения во фразах и интонацию. Читайте предложения по частям, а затем целиком!
        </p>
      </div>

      {/* Phrase Chips Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-300">
        {PHRASES_A1.map((p, idx) => {
          const isActive = p.id === activePhraseId;
          return (
            <button
              key={p.id}
              onClick={() => setActivePhraseId(p.id)}
              className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-2 border ${
                isActive
                  ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200 shadow-2xs'
              }`}
            >
              <span className={`w-5 h-5 rounded-md flex items-center justify-center font-black text-[10px] ${
                isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-900'
              }`}>
                {idx + 1}
              </span>
              <span>{p.spanish}</span>
            </button>
          );
        })}
      </div>

      {/* Active Phrase Workspace */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        {/* Toggle Mode: Full vs Chunked */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
            Режим чтения:
          </div>

          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <button
              onClick={() => setChunkMode(true)}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                chunkMode ? 'bg-orange-500 text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Читай по частям</span>
            </button>
            <button
              onClick={() => setChunkMode(false)}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                !chunkMode ? 'bg-orange-500 text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              <span>Фраза целиком</span>
            </button>
          </div>
        </div>

        {/* Full Phrase Display */}
        <div className="text-center py-8 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2 overflow-hidden">
          <div className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-sans break-words max-w-full leading-snug">
            {activePhrase.spanish}
          </div>
          <div className="text-xs font-bold text-orange-600 break-words max-w-full">
            [{activePhrase.transcriptionRu}]
          </div>
        </div>

        {/* Chunked Reading Mode Section */}
        {chunkMode ? (
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-orange-500" />
              <span>Разбивка на ритмические группы (повторите каждый фрагмент):</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activePhrase.chunks.map((chunk, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-3 text-center group hover:border-orange-300 transition-all shadow-2xs"
                >
                  <div className="text-xs font-extrabold text-orange-600">Часть {idx + 1}</div>
                  <div className="text-lg font-black text-slate-900 font-sans">{chunk}</div>

                  <div className="flex items-center justify-center gap-2 pt-1">
                    <button
                      onClick={() => speakSpanishText(chunk, 0.8, dialect)}
                      className="p-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-xs flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Слушать</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Phonetic Tip Box */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-orange-600 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>Фонетические особенности фразы:</span>
          </div>
          <p className="text-sm text-slate-800 leading-relaxed font-semibold">
            {activePhrase.intonationNoteRu}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              onClick={() => speakSpanishText(activePhrase.spanish, 0.9, dialect)}
              className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-orange-200 transition-all"
            >
              <Volume2 className="w-4 h-4" />
              <span>Обычная скорость</span>
            </button>
            <button
              onClick={() => speakSpanishText(activePhrase.spanish, 0.55, dialect)}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200 transition-all"
            >
              <span>🐢 Медленно</span>
            </button>
          </div>

          <button
            onClick={() => onSelectWordToPractice(activePhrase.spanish)}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-200 transition-all"
          >
            <span>Записать голос и проверить</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
