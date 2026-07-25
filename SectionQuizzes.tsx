import React, { useState } from 'react';
import { QUIZ_CHOICES, QUIZ_FIND_INCORRECT, ACCENT_EXERCISES } from './data';
import { Dialect } from './types';
import { speakSpanishText } from './soundUtils';
import { CheckCircle2, Volume2, Sparkles, HelpCircle, XCircle } from 'lucide-react';

interface SectionQuizzesProps {
  dialect: Dialect;
}

export const SectionQuizzes: React.FC<SectionQuizzesProps> = ({ dialect }) => {
  const [quizTab, setQuizTab] = useState<'choices' | 'incorrect' | 'accent'>('choices');

  // State for Quiz 1: Choose Correct Pronunciation
  const [choiceIdx, setChoiceIdx] = useState<number>(0);
  const [choiceSelectedOpt, setChoiceSelectedOpt] = useState<number | null>(null);

  // State for Quiz 2: Find Incorrect Pronunciation
  const [incorrectIdx, setIncorrectIdx] = useState<number>(0);
  const [incorrectSelectedOpt, setIncorrectSelectedOpt] = useState<number | null>(null);

  // State for Quiz 3: Accent / Stress Syllable
  const [accentIdx, setAccentIdx] = useState<number>(0);
  const [accentSelectedSyllable, setAccentSelectedSyllable] = useState<number | null>(null);

  const activeChoice = QUIZ_CHOICES[choiceIdx];
  const activeIncorrect = QUIZ_FIND_INCORRECT[incorrectIdx];
  const activeAccent = ACCENT_EXERCISES[accentIdx];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold w-max mb-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-orange-500" />
          <span>Проверка фонетических знаний</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Фонетические тесты и правила ударения
        </h2>
        <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
          Проверьте понимание правил испанского чтения, графических ударений и произношения без каких-либо упражнений на перевод или грамматику!
        </p>

        {/* Tab Switcher */}
        <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
          <button
            onClick={() => setQuizTab('choices')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
              quizTab === 'choices'
                ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
            }`}
          >
            1. Выбери правильное произношение
          </button>
          <button
            onClick={() => setQuizTab('incorrect')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
              quizTab === 'incorrect'
                ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
            }`}
          >
            2. Найди неправильное произношение
          </button>
          <button
            onClick={() => setQuizTab('accent')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
              quizTab === 'accent'
                ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
            }`}
          >
            3. Правила ударения
          </button>
        </div>
      </div>

      {/* QUIZ 1: CHOOSE CORRECT PRONUNCIATION */}
      {quizTab === 'choices' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase">Вопрос {choiceIdx + 1} из {QUIZ_CHOICES.length}</span>
              <h3 className="text-xl font-black text-slate-900 mt-1">Как правильно произносится это слово?</h3>
            </div>
            <button
              onClick={() => speakSpanishText(activeChoice.word, 0.9, dialect)}
              className="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
            >
              <Volume2 className="w-4 h-4" />
              <span>Слушать</span>
            </button>
          </div>

          <div className="text-center py-8 bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden px-4">
            <div className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-sans break-words max-w-full">
              {activeChoice.word}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeChoice.options.map((opt, optIdx) => {
              const isSelected = choiceSelectedOpt === optIdx;
              const isCorrect = optIdx === activeChoice.correctIndex;

              let btnClass = 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200 shadow-2xs';
              if (choiceSelectedOpt !== null) {
                if (isCorrect) btnClass = 'bg-emerald-600 text-white border-emerald-600 shadow-md';
                else if (isSelected) btnClass = 'bg-red-600 text-white border-red-600';
                else btnClass = 'bg-slate-100 text-slate-400 border-slate-200 opacity-50';
              }

              return (
                <button
                  key={optIdx}
                  onClick={() => setChoiceSelectedOpt(optIdx)}
                  className={`p-4 rounded-xl font-bold text-base transition-all border text-center ${btnClass}`}
                >
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {choiceSelectedOpt !== null && (
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-orange-600 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span>Фонетическое объяснение:</span>
              </div>
              <p className="text-sm text-slate-800 font-semibold">{activeChoice.explanationRu}</p>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => {
                    setChoiceSelectedOpt(null);
                    setChoiceIdx((prev) => (prev + 1) % QUIZ_CHOICES.length);
                  }}
                  className="px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs shadow-md shadow-orange-200"
                >
                  Следующий вопрос →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* QUIZ 2: FIND INCORRECT PRONUNCIATION */}
      {quizTab === 'incorrect' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-xs font-bold text-orange-600 uppercase">Вопрос {incorrectIdx + 1} из {QUIZ_FIND_INCORRECT.length}</span>
            <h3 className="text-xl font-black text-slate-900 mt-1">Найдите слово с НЕПРАВИЛЬНОЙ транскрипцией:</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeIncorrect.items.map((item, itemIdx) => {
              const isSelected = incorrectSelectedOpt === itemIdx;
              const isWrongItem = itemIdx === activeIncorrect.incorrectIndex;

              let btnClass = 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200 shadow-2xs';
              if (incorrectSelectedOpt !== null) {
                if (isWrongItem) btnClass = 'bg-emerald-600 text-white border-emerald-600 shadow-md';
                else if (isSelected) btnClass = 'bg-red-600 text-white border-red-600';
                else btnClass = 'bg-slate-100 text-slate-400 border-slate-200 opacity-50';
              }

              return (
                <button
                  key={itemIdx}
                  onClick={() => setIncorrectSelectedOpt(itemIdx)}
                  className={`p-4 rounded-xl font-bold transition-all border text-left flex items-center justify-between ${btnClass}`}
                >
                  <div>
                    <div className="text-lg font-black">{item.word}</div>
                    <div className={`text-xs ${incorrectSelectedOpt !== null && (isWrongItem || isSelected) ? 'text-white/80' : 'text-orange-600'}`}>
                      [{item.transcriptionRu}]
                    </div>
                  </div>
                  <Volume2
                    className="w-4 h-4 text-slate-400 hover:text-orange-600"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakSpanishText(item.word, 0.9, dialect);
                    }}
                  />
                </button>
              );
            })}
          </div>

          {incorrectSelectedOpt !== null && (
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-orange-600 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span>Разбор ошибки:</span>
              </div>
              <p className="text-sm text-slate-800 font-semibold">{activeIncorrect.explanationRu}</p>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => {
                    setIncorrectSelectedOpt(null);
                    setIncorrectIdx((prev) => (prev + 1) % QUIZ_FIND_INCORRECT.length);
                  }}
                  className="px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs shadow-md shadow-orange-200"
                >
                  Следующий вопрос →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* QUIZ 3: ACCENTUATION EXERCISES */}
      {quizTab === 'accent' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase">Упражнение {accentIdx + 1} из {ACCENT_EXERCISES.length}</span>
              <h3 className="text-xl font-black text-slate-900 mt-1">Выберите УДАРНЫЙ слог в этом слове:</h3>
            </div>
            <button
              onClick={() => speakSpanishText(activeAccent.word, 0.9, dialect)}
              className="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
            >
              <Volume2 className="w-4 h-4" />
              <span>Прослушать</span>
            </button>
          </div>

          <div className="text-center py-8 bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden px-4">
            <div className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-sans break-words max-w-full">
              {activeAccent.word}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {activeAccent.syllables.map((syl, sylIdx) => {
              const isSelected = accentSelectedSyllable === sylIdx;
              const isCorrect = sylIdx === activeAccent.correctStressedSyllableIndex;

              let btnClass = 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200 shadow-2xs';
              if (accentSelectedSyllable !== null) {
                if (isCorrect) btnClass = 'bg-emerald-600 text-white border-emerald-600 shadow-md';
                else if (isSelected) btnClass = 'bg-red-600 text-white border-red-600';
                else btnClass = 'bg-slate-100 text-slate-400 border-slate-200 opacity-50';
              }

              return (
                <button
                  key={sylIdx}
                  onClick={() => setAccentSelectedSyllable(sylIdx)}
                  className={`px-6 py-4 rounded-xl font-black text-2xl font-sans transition-all border ${btnClass}`}
                >
                  <span>{syl}</span>
                </button>
              );
            })}
          </div>

          {accentSelectedSyllable !== null && (
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-orange-600 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span>Правило испанского ударения:</span>
              </div>
              <p className="text-sm text-slate-800 font-semibold">{activeAccent.ruleExplanationRu}</p>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => {
                    setAccentSelectedSyllable(null);
                    setAccentIdx((prev) => (prev + 1) % ACCENT_EXERCISES.length);
                  }}
                  className="px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs shadow-md shadow-orange-200"
                >
                  Следующее слово →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
