import React, { useState } from 'react';
import { SOUND_LESSONS } from './data';
import { Dialect } from './types';
import { speakSpanishText } from './soundUtils';
import { Volume2, Play, Info, Sparkles, ArrowRight } from 'lucide-react';

interface SectionSoundsProps {
  dialect: Dialect;
  onSelectWordToPractice: (word: string) => void;
}

export const SectionSounds: React.FC<SectionSoundsProps> = ({
  dialect,
  onSelectWordToPractice,
}) => {
  const [activeLessonId, setActiveLessonId] = useState<string>(SOUND_LESSONS[0].id);

  const activeLesson = SOUND_LESSONS.find((l) => l.id === activeLessonId) || SOUND_LESSONS[0];

  return (
    <div className="space-y-6">
      {/* Banner Intro */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Фонетическая база уровня A1</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Буквы и основные звуки испанского языка
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
              Нажмите на букву или правило, прослушайте произношение образцовых слов и отправьте любое слово в интерактивный тренажёр записи!
            </p>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center gap-2 font-medium">
            <Info className="w-4 h-4 text-orange-500 shrink-0" />
            <span>
              Режим: <strong className="text-slate-900 font-bold">{dialect === 'es_es' ? 'Испания (C/Z = [th])' : 'Латинская Америка (C/Z = [s])'}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Lesson Navigation Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-300">
        {SOUND_LESSONS.map((lesson) => {
          const isActive = lesson.id === activeLessonId;
          return (
            <button
              key={lesson.id}
              onClick={() => setActiveLessonId(lesson.id)}
              className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-2 border ${
                isActive
                  ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200 scale-102'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200 shadow-2xs'
              }`}
            >
              <span className={`min-w-[20px] px-1.5 h-5 rounded-md flex items-center justify-center font-black text-[11px] ${
                isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-900'
              }`}>
                {lesson.letter}
              </span>
              <span>{lesson.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Lesson Details Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="flex items-center gap-4">
            <div className="min-w-14 px-3 h-14 rounded-2xl bg-orange-500 flex items-center justify-center font-black text-xl sm:text-2xl text-white shadow-md shadow-orange-200 shrink-0">
              {activeLesson.letter}
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">{activeLesson.title}</h3>
              <p className="text-xs font-semibold text-slate-400 mt-0.5">Правило чтения для уровня A1</p>
            </div>
          </div>
        </div>

        {/* Rule Explanation */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-orange-600">Правило произношения:</h4>
          <p className="text-sm text-slate-800 leading-relaxed font-semibold">{activeLesson.ruleExplanation}</p>
          {activeLesson.spainVsLatAmNote && (
            <div className="mt-2 pt-2 border-t border-slate-200 text-xs text-slate-600 font-medium flex items-start gap-2">
              <Info className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span>{activeLesson.spainVsLatAmNote}</span>
            </div>
          )}
        </div>

        {/* Example Words Grid */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-orange-500" />
            <span>Примеры слов для тренировки:</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeLesson.words.map((wordObj, idx) => (
              <div
                key={idx}
                className="bg-white hover:border-orange-200 transition-all border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-3 group shadow-2xs hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight group-hover:text-orange-600 transition-colors break-words max-w-full">
                      {wordObj.spanish}
                    </div>
                    <div className="text-xs font-bold text-orange-600 mt-1">
                      [{wordObj.transcriptionRu}]
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {/* Normal Speed Listen */}
                    <button
                      onClick={() => speakSpanishText(wordObj.spanish, 0.9, dialect)}
                      className="p-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition-all shadow-sm flex items-center gap-1.5 text-xs font-bold"
                      title="Слушать обычную скорость"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Слушать</span>
                    </button>
                    {/* Slow Speed Listen */}
                    <button
                      onClick={() => speakSpanishText(wordObj.spanish, 0.55, dialect)}
                      className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all text-xs font-bold border border-slate-200"
                      title="Медленно"
                    >
                      <span>🐢</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 font-medium">
                  💡 {wordObj.tipRu}
                </p>

                <button
                  onClick={() => onSelectWordToPractice(wordObj.spanish)}
                  className="w-full mt-1 py-2.5 px-3 rounded-lg bg-slate-100 hover:bg-orange-500 hover:text-white text-slate-800 font-bold text-xs transition-all border border-slate-200 hover:border-orange-500 flex items-center justify-center gap-2 group/btn"
                >
                  <span>Повторить голосом в тренажере</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
