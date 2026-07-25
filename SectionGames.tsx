import React, { useState } from 'react';
import { Gamepad2, Sparkles, Volume2, Flame, Trophy, Play, CheckCircle2, RefreshCw } from 'lucide-react';
import { VOCABULARY_A1 } from './data';
import { Dialect } from './types';
import { speakSpanishText } from './soundUtils';

interface SectionGamesProps {
  dialect: Dialect;
  onSelectWordToPractice: (word: string) => void;
}

export const SectionGames: React.FC<SectionGamesProps> = ({
  dialect,
  onSelectWordToPractice,
}) => {
  const [activeGame, setActiveGame] = useState<string>('guess_by_audio');

  // Game 1: Guess Word by Audio
  const [guessGameWordIndex, setGuessGameWordIndex] = useState<number>(0);
  const [guessOptions, setGuessOptions] = useState<string[]>([]);
  const [guessAnswerSelected, setGuessAnswerSelected] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);

  const targetWordObj = VOCABULARY_A1[guessGameWordIndex % VOCABULARY_A1.length];

  // Initialize or reset Guess Game using current target word
  const startGuessGame = (idx: number) => {
    const currentTarget = VOCABULARY_A1[idx % VOCABULARY_A1.length];
    const otherWords = VOCABULARY_A1.filter((w) => w.spanish !== currentTarget.spanish)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map((w) => w.spanish);

    const allOpts = [currentTarget.spanish, ...otherWords].sort(() => 0.5 - Math.random());
    setGuessOptions(allOpts);
    setGuessAnswerSelected(null);
  };

  React.useEffect(() => {
    startGuessGame(guessGameWordIndex);
  }, [guessGameWordIndex]);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold w-max mb-2">
          <Gamepad2 className="w-3.5 h-3.5 text-orange-500" />
          <span>Фонетические тренировки в игровом формате</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Игровые режимы и тренировки
        </h2>
        <p className="text-slate-600 text-sm mt-1 max-w-2xl font-medium">
          Развивайте фонетический слух и реакцию в соревновательном игровом стиле!
        </p>
      </div>

      {/* Game Modes Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => setActiveGame('guess_by_audio')}
          className={`p-4 rounded-xl font-bold text-xs sm:text-sm border transition-all text-left space-y-1 ${
            activeGame === 'guess_by_audio'
              ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-2xs'
          }`}
        >
          <div className="text-base">🎧</div>
          <div className="font-extrabold">Угадай слово по аудио</div>
        </button>

        <button
          onClick={() => setActiveGame('marathon')}
          className={`p-4 rounded-xl font-bold text-xs sm:text-sm border transition-all text-left space-y-1 ${
            activeGame === 'marathon'
              ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-2xs'
          }`}
        >
          <div className="text-base">🏃‍♂️</div>
          <div className="font-extrabold">Фонетический марафон</div>
        </button>

        <button
          onClick={() => setActiveGame('errorless')}
          className={`p-4 rounded-xl font-bold text-xs sm:text-sm border transition-all text-left space-y-1 ${
            activeGame === 'errorless'
              ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-2xs'
          }`}
        >
          <div className="text-base">🎯</div>
          <div className="font-extrabold">10 слов без ошибок</div>
        </button>

        <button
          onClick={() => setActiveGame('speed')}
          className={`p-4 rounded-xl font-bold text-xs sm:text-sm border transition-all text-left space-y-1 ${
            activeGame === 'speed'
              ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-2xs'
          }`}
        >
          <div className="text-base">⚡</div>
          <div className="font-extrabold">Скажи быстрее</div>
        </button>
      </div>

      {/* ACTIVE GAME: GUESS WORD BY AUDIO */}
      {activeGame === 'guess_by_audio' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase">Очки: {score}</span>
              <h3 className="text-xl font-black text-slate-900 mt-1">Прослушайте звук и выберите слово:</h3>
            </div>
            <button
              onClick={() => speakSpanishText(targetWordObj.spanish, 0.9, dialect)}
              className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-orange-200 active:scale-95 transition-all"
            >
              <Volume2 className="w-4 h-4" />
              <span>Воспроизвести звук</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {guessOptions.map((opt, idx) => {
              const isSelected = guessAnswerSelected === opt;
              const isCorrect = opt === targetWordObj.spanish;

              let btnClass = 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200 shadow-2xs';
              if (guessAnswerSelected !== null) {
                if (isCorrect) btnClass = 'bg-emerald-600 text-white border-emerald-600 shadow-md';
                else if (isSelected) btnClass = 'bg-red-600 text-white border-red-600';
                else btnClass = 'bg-slate-100 text-slate-400 border-slate-200 opacity-50';
              }

              return (
                <button
                  key={idx}
                  onClick={() => {
                    if (guessAnswerSelected === null) {
                      setGuessAnswerSelected(opt);
                      if (opt === targetWordObj.spanish) setScore((s) => s + 10);
                    }
                  }}
                  className={`p-5 rounded-xl font-black text-xl transition-all border text-center ${btnClass}`}
                >
                  <span className="break-words max-w-full">{opt}</span>
                </button>
              );
            })}
          </div>

          {guessAnswerSelected !== null && (
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div className="text-sm font-bold text-slate-800">
                {guessAnswerSelected === targetWordObj.spanish ? (
                  <span className="text-emerald-700 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Отлично! +10 очков. [{targetWordObj.transcriptionRu}]</span>
                  </span>
                ) : (
                  <span className="text-red-600">
                    Ошибка. Правильно: {targetWordObj.spanish} [{targetWordObj.transcriptionRu}]
                  </span>
                )}
              </div>

              <button
                onClick={() => {
                  setGuessGameWordIndex((i) => i + 1);
                }}
                className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs shadow-md shadow-orange-200"
              >
                Следующий раунд →
              </button>
            </div>
          )}
        </div>
      )}

      {/* MARATHON & OTHER MODES QUICK LAUNCH */}
      {activeGame !== 'guess_by_audio' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm text-center space-y-4">
          <Trophy className="w-12 h-12 text-orange-500 mx-auto" />
          <h3 className="text-2xl font-black text-slate-900">Режим карточного тестирования голосом</h3>
          <p className="text-slate-600 text-sm font-medium max-w-md mx-auto">
            Откройте интерактивный голосовой тренажёр и произнесите случайные слова подряд для проверки произношения!
          </p>

          <button
            onClick={() => onSelectWordToPractice(targetWordObj.spanish)}
            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm inline-flex items-center gap-2 shadow-md shadow-orange-200 transition-all"
          >
            <span>Запустить режим микрофона ({targetWordObj.spanish})</span>
            <Play className="w-4 h-4 fill-white" />
          </button>
        </div>
      )}
    </div>
  );
};
