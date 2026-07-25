import React from 'react';
import { Dialect, SectionType } from './types';
import {
  Volume2,
  Mic,
  Scale,
  MessageSquare,
  BookOpen,
  Zap,
  CheckCircle2,
  Gamepad2,
  BookMarked,
  BarChart2,
  Flame,
  Globe2,
} from 'lucide-react';

interface NavbarProps {
  activeSection: SectionType;
  setActiveSection: (section: SectionType) => void;
  dialect: Dialect;
  setDialect: (dialect: Dialect) => void;
  streak: number;
}

const NAV_ITEMS: { id: SectionType; label: string; icon: React.ReactNode }[] = [
  { id: 'sounds', label: 'Буквы и звуки', icon: <Volume2 className="w-4 h-4" /> },
  { id: 'repeat', label: 'Повтори слово', icon: <Mic className="w-4 h-4" /> },
  { id: 'minimal_pairs', label: 'Минимальные пары', icon: <Scale className="w-4 h-4" /> },
  { id: 'phrases', label: 'Простые фразы', icon: <MessageSquare className="w-4 h-4" /> },
  { id: 'reading', label: 'Чтение вслух', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'twisters', label: 'Скороговорки', icon: <Zap className="w-4 h-4" /> },
  { id: 'quizzes', label: 'Ударение и Тесты', icon: <CheckCircle2 className="w-4 h-4" /> },
  { id: 'games', label: 'Игровые режимы', icon: <Gamepad2 className="w-4 h-4" /> },
  { id: 'vocabulary', label: '100+ Слов', icon: <BookMarked className="w-4 h-4" /> },
  { id: 'progress', label: 'Мой прогресс', icon: <BarChart2 className="w-4 h-4" /> },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  setActiveSection,
  dialect,
  setDialect,
  streak,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Logo & Brand */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <div
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => setActiveSection('sounds')}
            >
              <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center font-bold text-lg text-white shadow-md shadow-orange-200 transition-transform group-hover:scale-105 shrink-0">
                H
              </div>
              <div className="min-w-0">
                <h1 className="font-extrabold text-lg leading-tight tracking-tight text-slate-900 truncate">
                  HolaFONETICA <span className="text-orange-600 font-black">A1</span>
                </h1>
                <p className="text-[11px] text-slate-500 font-medium truncate">Фонетический тренажёр испанского языка</p>
              </div>
            </div>

            {/* Dialect & Streak on mobile */}
            <div className="flex items-center gap-2 md:hidden">
              <div className="flex items-center gap-1 bg-orange-50 border border-orange-200 text-orange-700 text-xs px-2.5 py-1 rounded-full font-bold">
                <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                <span>{streak} дн</span>
              </div>
            </div>
          </div>

          {/* Right Controls: Level Badge, Dialect Selector & Streak */}
          <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-3">
            <span className="hidden lg:inline-block px-2.5 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-md uppercase tracking-wider">
              A1 Начальный уровень
            </span>

            {/* Dialect Selector */}
            <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
              <div className="flex items-center gap-1 px-2 text-slate-500 font-medium">
                <Globe2 className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline text-[11px]">Диалект:</span>
              </div>
              <button
                onClick={() => setDialect('es_es')}
                className={`px-2.5 py-1 rounded-md transition-all text-xs font-bold flex items-center gap-1 ${
                  dialect === 'es_es'
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Испания (звук th для C/Z)"
              >
                <span>🇪🇸</span>
                <span>Испания</span>
              </button>
              <button
                onClick={() => setDialect('es_la')}
                className={`px-2.5 py-1 rounded-md transition-all text-xs font-bold flex items-center gap-1 ${
                  dialect === 'es_la'
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Латинская Америка (звук s для C/Z)"
              >
                <span>🇲🇽</span>
                <span>Латам</span>
              </button>
            </div>

            {/* Streak Counter on Desktop */}
            <div className="hidden md:flex items-center gap-1.5 bg-orange-50 border border-orange-200 text-orange-700 text-xs px-3 py-1.5 rounded-lg font-bold shadow-xs">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-bounce" />
              <span>🔥 {streak} дней подряд</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <nav className="mt-3 flex items-center gap-1 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-300">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-orange-50 text-orange-700 font-bold border border-orange-200/80 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
