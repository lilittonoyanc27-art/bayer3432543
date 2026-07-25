import React, { useState } from 'react';
import { VOCABULARY_A1 } from './data';
import { Dialect } from './types';
import { speakSpanishText } from './soundUtils';
import { BookMarked, Volume2, Search, ArrowRight, Sparkles } from 'lucide-react';

interface SectionVocabularyProps {
  dialect: Dialect;
  onSelectWordToPractice: (word: string) => void;
}

const CATEGORIES = [
  'Все',
  'Семья',
  'Школа',
  'Дом',
  'Еда',
  'Животные',
  'Город',
  'Транспорт',
  'Погода',
  'Числа',
  'Цвета',
  'Действия',
];

export const SectionVocabulary: React.FC<SectionVocabularyProps> = ({
  dialect,
  onSelectWordToPractice,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('Все');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredWords = VOCABULARY_A1.filter((w) => {
    const matchesCategory = activeCategory === 'Все' || w.category === activeCategory;
    const matchesSearch =
      w.spanish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.transcriptionRu.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold w-max mb-2">
          <BookMarked className="w-3.5 h-3.5 text-orange-500" />
          <span>Словарь произношения уровня A1 (100+ слов)</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Словарь базовой лексики
        </h2>
        <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
          Слова поделены на слоги с точным указанием ударного слога, медленным/обычным воспроизведением и объяснением сложных звуков!
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Поиск по слову или транскрипции..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-all shadow-2xs"
          />
        </div>

        {/* Category Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-300">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200 shadow-2xs'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Words Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredWords.map((word) => (
          <div
            key={word.id}
            className="bg-white border border-slate-200 hover:border-orange-300 transition-all rounded-2xl p-5 space-y-3 flex flex-col justify-between group shadow-2xs"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-orange-600">
                <span>{word.category}</span>
                <span className="text-slate-500 font-semibold">
                  [{word.transcriptionRu}]
                </span>
              </div>

              {/* Spanish word with stressed syllable highlight */}
              <div className="text-2xl font-black text-slate-900 group-hover:text-orange-600 transition-colors mt-1 font-sans tracking-tight break-words max-w-full">
                {word.spanish}
              </div>

              {/* Syllable Breakdown */}
              <div className="flex items-center gap-1 mt-2 flex-wrap max-w-full">
                <span className="text-[11px] text-slate-400 font-bold mr-1">Слоги:</span>
                {word.syllables.map((syl, sIdx) => {
                  const isStressed = sIdx === word.stressedIndex;
                  return (
                    <span
                      key={sIdx}
                      className={`px-2 py-0.5 rounded text-xs font-sans font-bold ${
                        isStressed
                          ? 'bg-orange-500 text-white border border-orange-500 shadow-2xs'
                          : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      {syl}
                    </span>
                  );
                })}
              </div>

              <p className="text-xs font-medium text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200 mt-3">
                💡 {word.difficultSoundTipRu}
              </p>
            </div>

            {/* Controls */}
            <div className="pt-2 flex items-center justify-between gap-2 border-t border-slate-100">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => speakSpanishText(word.spanish, 0.9, dialect)}
                  className="p-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-2xs flex items-center gap-1"
                  title="Нормальная скорость"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Слушать</span>
                </button>
                <button
                  onClick={() => speakSpanishText(word.spanish, 0.55, dialect)}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200"
                  title="Медленно"
                >
                  <span>🐢</span>
                </button>
              </div>

              <button
                onClick={() => onSelectWordToPractice(word.spanish)}
                className="px-3 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs transition-all border border-slate-200 flex items-center gap-1 shadow-2xs"
              >
                <span>Тренировать</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
