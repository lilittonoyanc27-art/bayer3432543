import React, { useState, useEffect } from 'react';
import { Dialect, SectionType, UserProgressData } from './types';
import { Navbar } from './Navbar';
import { SectionSounds } from './SectionSounds';
import { SectionRepeat } from './SectionRepeat';
import { SectionMinimalPairs } from './SectionMinimalPairs';
import { SectionPhrases } from './SectionPhrases';
import { SectionReading } from './SectionReading';
import { SectionTwisters } from './SectionTwisters';
import { SectionQuizzes } from './SectionQuizzes';
import { SectionGames } from './SectionGames';
import { SectionVocabulary } from './SectionVocabulary';
import { SectionProgress } from './SectionProgress';

const LOCAL_STORAGE_PROGRESS_KEY = 'spanish_phonetics_progress_a1';

const INITIAL_PROGRESS: UserProgressData = {
  attemptsCount: 14,
  bestScore: 92,
  scoresHistory: [78, 84, 88, 92, 85, 90],
  masteredSounds: ['CH', 'H (немая)', 'QU (К)', 'Ñ', 'B/V', 'Z (Испания/Латам)'],
  problemLetters: ['R/RR (раскатистый)', 'J (гортанный Х)', 'G перед E/I'],
  wordsWithErrors: ['jamón', 'perro', 'guitarra', 'pingüino', 'hijo', 'correr'],
  dailyStreak: 3,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedExercises: ['lesson_j', 'lesson_r_rr'],
};

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionType>('sounds');
  const [dialect, setDialect] = useState<Dialect>('es_es');
  const [practiceWord, setPracticeWord] = useState<string>('jamón');

  // Load progress from localStorage or initial defaults
  const [progress, setProgress] = useState<UserProgressData>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_PROGRESS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse progress from localStorage', e);
    }
    return INITIAL_PROGRESS;
  });

  // Save progress to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Failed to save progress to localStorage', e);
    }
  }, [progress]);

  // Handler when user selects a word to practice in voice trainer
  const handleSelectWordToPractice = (word: string) => {
    setPracticeWord(word);
    setActiveSection('repeat');
  };

  // Handler when a user completes a voice recording test
  const handleRecordSuccess = (score: number) => {
    setProgress((prev) => {
      const newHistory = [...prev.scoresHistory, score];
      const newBest = Math.max(prev.bestScore, score);

      return {
        ...prev,
        attemptsCount: prev.attemptsCount + 1,
        bestScore: newBest,
        scoresHistory: newHistory,
      };
    });
  };

  const handleResetProgress = () => {
    if (window.confirm('Сбросить весь сохраненный прогресс и начать заново?')) {
      const resetData: UserProgressData = {
        attemptsCount: 0,
        bestScore: 0,
        scoresHistory: [],
        masteredSounds: [],
        problemLetters: ['R/RR', 'J', 'G перед E/I'],
        wordsWithErrors: ['jamón', 'perro'],
        dailyStreak: 1,
        lastActiveDate: new Date().toISOString().split('T')[0],
        completedExercises: [],
      };
      setProgress(resetData);
      localStorage.setItem(LOCAL_STORAGE_PROGRESS_KEY, JSON.stringify(resetData));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Top Header Navbar */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        dialect={dialect}
        setDialect={setDialect}
        streak={progress.dailyStreak}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeSection === 'sounds' && (
          <SectionSounds
            dialect={dialect}
            onSelectWordToPractice={handleSelectWordToPractice}
          />
        )}

        {activeSection === 'repeat' && (
          <SectionRepeat
            initialWord={practiceWord}
            dialect={dialect}
            onRecordSuccess={handleRecordSuccess}
          />
        )}

        {activeSection === 'minimal_pairs' && (
          <SectionMinimalPairs
            dialect={dialect}
            onSelectWordToPractice={handleSelectWordToPractice}
          />
        )}

        {activeSection === 'phrases' && (
          <SectionPhrases
            dialect={dialect}
            onSelectWordToPractice={handleSelectWordToPractice}
          />
        )}

        {activeSection === 'reading' && (
          <SectionReading
            dialect={dialect}
            onSelectWordToPractice={handleSelectWordToPractice}
          />
        )}

        {activeSection === 'twisters' && (
          <SectionTwisters
            dialect={dialect}
            onSelectWordToPractice={handleSelectWordToPractice}
          />
        )}

        {activeSection === 'quizzes' && <SectionQuizzes dialect={dialect} />}

        {activeSection === 'games' && (
          <SectionGames
            dialect={dialect}
            onSelectWordToPractice={handleSelectWordToPractice}
          />
        )}

        {activeSection === 'vocabulary' && (
          <SectionVocabulary
            dialect={dialect}
            onSelectWordToPractice={handleSelectWordToPractice}
          />
        )}

        {activeSection === 'progress' && (
          <SectionProgress
            progress={progress}
            onResetProgress={handleResetProgress}
            onSelectWordToPractice={handleSelectWordToPractice}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-[11px] text-slate-500 font-medium">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 uppercase tracking-wider">
          <div className="flex items-center gap-4">
            <span className="font-bold text-slate-700">HolaFONETICA v1.4</span>
            <span>•</span>
            <span>Испанское произношение A1</span>
          </div>
          <div>Интерфейс на русском языке • Поддержка микрофона: OK • Голосовой аналитический тренажёр</div>
        </div>
      </footer>
    </div>
  );
}
