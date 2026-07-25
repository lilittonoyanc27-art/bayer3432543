import React, { useState } from 'react';
import { MINIMAL_PAIRS } from './data';
import { Dialect } from './types';
import { speakSpanishText } from './soundUtils';
import { Volume2, Scale, Sparkles, CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react';

interface SectionMinimalPairsProps {
  dialect: Dialect;
  onSelectWordToPractice: (word: string) => void;
}

export const SectionMinimalPairs: React.FC<SectionMinimalPairsProps> = ({
  dialect,
  onSelectWordToPractice,
}) => {
  const [activePairId, setActivePairId] = useState<string>(MINIMAL_PAIRS[0].id);
  const [quizAnswerSelected, setQuizAnswerSelected] = useState<number | null>(null);
  const [quizWordToPlay, setQuizWordToPlay] = useState<1 | 2>(1);

  const activePair = MINIMAL_PAIRS.find((p) => p.id === activePairId) || MINIMAL_PAIRS[0];

  const handlePlayQuizAudio = () => {
    const word = quizWordToPlay === 1 ? activePair.word1.spanish : activePair.word2.spanish;
    speakSpanishText(word, 0.85, dialect);
  };

  const handleStartNewQuiz = (pairId: string) => {
    setActivePairId(pairId);
    setQuizAnswerSelected(null);
    setQuizWordToPlay(Math.random() > 0.5 ? 1 : 2);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold w-max mb-2">
          <Scale className="w-3.5 h-3.5 text-orange-500" />
          <span>Различение похожих звуков</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Минимальные пары испанского языка
        </h2>
        <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
          Минимальные пары — это слова, различающиеся всего одним звуком (например, <strong className="text-slate-900">pero</strong> — но, а <strong className="text-slate-900">perro</strong> — собака). Настройте тонкое слуховое восприятие!
        </p>
      </div>

      {/* Pair Chips Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-300">
        {MINIMAL_PAIRS.map((pair) => {
          const isActive = pair.id === activePairId;
          return (
            <button
              key={pair.id}
              onClick={() => handleStartNewQuiz(pair.id)}
              className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-2 border ${
                isActive
                  ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200 shadow-2xs'
              }`}
            >
              <span>{pair.word1.spanish}</span>
              <span className={`font-extrabold ${isActive ? 'text-white/60' : 'text-slate-400'}`}>/</span>
              <span>{pair.word2.spanish}</span>
            </button>
          );
        })}
      </div>

      {/* Active Pair Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-8">
        {/* Words Side by Side Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Word 1 */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center space-y-3 relative group hover:border-orange-300 transition-all overflow-hidden">
            <div className="text-3xl sm:text-5xl font-black text-slate-900 group-hover:text-orange-600 transition-colors font-sans tracking-tight break-words max-w-full">
              {activePair.word1.spanish}
            </div>
            <div className="text-xs font-bold text-slate-500 font-mono">{activePair.word1.ipa}</div>
            <div className="text-xs font-bold text-orange-600">[{activePair.word1.transcriptionRu}]</div>
            <div className="text-xs font-semibold text-slate-700 bg-white py-1.5 px-3 rounded-lg border border-slate-200 inline-block shadow-2xs">
              💡 {activePair.word1.meaningTipRu}
            </div>

            <div className="pt-2 flex items-center justify-center gap-2">
              <button
                onClick={() => speakSpanishText(activePair.word1.spanish, 0.9, dialect)}
                className="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all"
              >
                <Volume2 className="w-4 h-4" />
                <span>Слушать</span>
              </button>
              <button
                onClick={() => onSelectWordToPractice(activePair.word1.spanish)}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs border border-slate-200 flex items-center gap-1.5 transition-all shadow-2xs"
              >
                <span>Тренировать</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Word 2 */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center space-y-3 relative group hover:border-orange-300 transition-all overflow-hidden">
            <div className="text-3xl sm:text-5xl font-black text-slate-900 group-hover:text-orange-600 transition-colors font-sans tracking-tight break-words max-w-full">
              {activePair.word2.spanish}
            </div>
            <div className="text-xs font-bold text-slate-500 font-mono">{activePair.word2.ipa}</div>
            <div className="text-xs font-bold text-orange-600">[{activePair.word2.transcriptionRu}]</div>
            <div className="text-xs font-semibold text-slate-700 bg-white py-1.5 px-3 rounded-lg border border-slate-200 inline-block shadow-2xs">
              💡 {activePair.word2.meaningTipRu}
            </div>

            <div className="pt-2 flex items-center justify-center gap-2">
              <button
                onClick={() => speakSpanishText(activePair.word2.spanish, 0.9, dialect)}
                className="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all"
              >
                <Volume2 className="w-4 h-4" />
                <span>Слушать</span>
              </button>
              <button
                onClick={() => onSelectWordToPractice(activePair.word2.spanish)}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs border border-slate-200 flex items-center gap-1.5 transition-all shadow-2xs"
              >
                <span>Тренировать</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Phonetic Difference Explanation */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-orange-600 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>В чём ключевое различие произношения:</span>
          </div>
          <p className="text-sm text-slate-800 leading-relaxed font-semibold">
            {activePair.differenceExplanationRu}
          </p>
        </div>

        {/* Step 2 Audio Quiz: Guess which word you heard */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
          <div className="flex items-center gap-2 text-sm font-black text-slate-900">
            <HelpCircle className="w-5 h-5 text-orange-500" />
            <span>Аудио-тест: Что вы услышали?</span>
          </div>
          <p className="text-xs font-semibold text-slate-500">
            Нажмите кнопку «Прослушать загаданное слово», затем выберите правильный вариант.
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePlayQuizAudio}
              className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-orange-200 transition-all active:scale-95"
            >
              <Volume2 className="w-4 h-4 text-white" />
              <span>Прослушать загаданное слово</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <button
              onClick={() => setQuizAnswerSelected(1)}
              className={`p-4 rounded-xl font-bold text-lg transition-all border text-center ${
                quizAnswerSelected === null
                  ? 'bg-white hover:bg-slate-100 text-slate-900 border-slate-200 shadow-2xs'
                  : quizAnswerSelected === 1
                  ? quizWordToPlay === 1
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                    : 'bg-red-600 text-white border-red-600'
                  : 'bg-slate-100 text-slate-400 border-slate-200 opacity-60'
              }`}
            >
              <span>{activePair.word1.spanish}</span>
            </button>

            <button
              onClick={() => setQuizAnswerSelected(2)}
              className={`p-4 rounded-xl font-bold text-lg transition-all border text-center ${
                quizAnswerSelected === null
                  ? 'bg-white hover:bg-slate-100 text-slate-900 border-slate-200 shadow-2xs'
                  : quizAnswerSelected === 2
                  ? quizWordToPlay === 2
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                    : 'bg-red-600 text-white border-red-600'
                  : 'bg-slate-100 text-slate-400 border-slate-200 opacity-60'
              }`}
            >
              <span>{activePair.word2.spanish}</span>
            </button>
          </div>

          {quizAnswerSelected !== null && (
            <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-xs font-bold flex items-center justify-between shadow-2xs">
              {quizAnswerSelected === quizWordToPlay ? (
                <span className="text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Правильно! Вы верно распознали звук.</span>
                </span>
              ) : (
                <span className="text-red-600">
                  Неверно. Правильное слово было: {quizWordToPlay === 1 ? activePair.word1.spanish : activePair.word2.spanish}
                </span>
              )}

              <button
                onClick={() => {
                  setQuizAnswerSelected(null);
                  setQuizWordToPlay(Math.random() > 0.5 ? 1 : 2);
                }}
                className="text-orange-600 hover:underline font-bold"
              >
                Ещё раз
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
