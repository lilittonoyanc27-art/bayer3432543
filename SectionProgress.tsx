import React from 'react';
import { UserProgressData } from './types';
import { BarChart2, Flame, Award, Sparkles, CheckCircle2, AlertTriangle, RefreshCw, Trophy } from 'lucide-react';

interface SectionProgressProps {
  progress: UserProgressData;
  onResetProgress: () => void;
  onSelectWordToPractice: (word: string) => void;
}

export const SectionProgress: React.FC<SectionProgressProps> = ({
  progress,
  onResetProgress,
  onSelectWordToPractice,
}) => {
  const avgScore =
    progress.scoresHistory.length > 0
      ? Math.round(
          progress.scoresHistory.reduce((a, b) => a + b, 0) / progress.scoresHistory.length
        )
      : 0;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold w-max mb-2">
          <BarChart2 className="w-3.5 h-3.5 text-orange-500" />
          <span>Персональный мониторинг произношения</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Ваш прогресс и результаты тренировок
        </h2>
        <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
          Отслеживайте динамику точности произношения, изученные звуки и рекомендации для ежедневного повторения.
        </p>
      </div>

      {/* Daily Recommendation Banner */}
      <div className="bg-orange-50/70 p-5 rounded-2xl border border-orange-200 shadow-2xs flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-md shadow-orange-200">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-orange-700">
            Персональная рекомендация на сегодня:
          </div>
          <p className="text-sm font-black text-slate-900">
            Сегодня повторите <span className="text-orange-600 underline decoration-orange-300">R/RR</span>, <span className="text-orange-600 underline decoration-orange-300">J</span> и правила <span className="text-orange-600 underline decoration-orange-300">ударения</span>!
          </p>
          <p className="text-xs text-slate-600 font-medium">
            Выполните 3 захода с микрофоном в разделе «Повтори слово» для закрепления раскатистого звука RR.
          </p>
        </div>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Streak */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl text-center space-y-1 shadow-2xs">
          <div className="flex items-center justify-center text-orange-500 mb-1">
            <Flame className="w-6 h-6 fill-orange-500" />
          </div>
          <div className="text-3xl font-black text-slate-900">{progress.dailyStreak}</div>
          <div className="text-xs text-slate-500 font-bold">Дней подряд</div>
        </div>

        {/* Attempts */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl text-center space-y-1 shadow-2xs">
          <div className="flex items-center justify-center text-emerald-600 mb-1">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="text-3xl font-black text-slate-900">{progress.attemptsCount}</div>
          <div className="text-xs text-slate-500 font-bold">Записей проверено</div>
        </div>

        {/* Best Score */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl text-center space-y-1 shadow-2xs">
          <div className="flex items-center justify-center text-orange-500 mb-1">
            <Trophy className="w-6 h-6" />
          </div>
          <div className="text-3xl font-black text-orange-600">{progress.bestScore}%</div>
          <div className="text-xs text-slate-500 font-bold">Лучший результат</div>
        </div>

        {/* Avg Score */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl text-center space-y-1 shadow-2xs">
          <div className="flex items-center justify-center text-slate-700 mb-1">
            <Award className="w-6 h-6" />
          </div>
          <div className="text-3xl font-black text-slate-800">{avgScore}%</div>
          <div className="text-xs text-slate-500 font-bold">Средняя точность</div>
        </div>
      </div>

      {/* Mastered & Problem Sounds */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mastered Sounds */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-black text-emerald-700">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Освоенные звуки и буквы:</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {progress.masteredSounds.map((snd, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-black text-xs"
              >
                {snd}
              </span>
            ))}
          </div>
        </div>

        {/* Problem Sounds */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-black text-red-600">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <span>Проблемные буквы и звуки (требуют внимания):</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {progress.problemLetters.map((snd, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl bg-red-50 border border-red-200 text-red-700 font-black text-xs"
              >
                {snd}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Words with Errors Log */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-2xs">
        <h3 className="text-lg font-black text-slate-900">Слова, в которых были сделаны ошибки:</h3>
        <p className="text-xs text-slate-500 font-medium">
          Нажмите на любое слово, чтобы отработать его произношение в интерактивном режиме.
        </p>

        <div className="flex flex-wrap gap-2">
          {progress.wordsWithErrors.map((word, idx) => (
            <button
              key={idx}
              onClick={() => onSelectWordToPractice(word)}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs border border-slate-200 transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <span>{word}</span>
              <span className="text-[10px] text-orange-600 font-black">→</span>
            </button>
          ))}
        </div>
      </div>

      {/* Reset progress */}
      <div className="pt-2 flex justify-end">
        <button
          onClick={onResetProgress}
          className="px-4 py-2 rounded-xl bg-white hover:bg-red-50 text-slate-500 hover:text-red-600 border border-slate-200 transition-all text-xs font-bold flex items-center gap-2 shadow-2xs"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Сбросить статистику прогресса</span>
        </button>
      </div>
    </div>
  );
};
