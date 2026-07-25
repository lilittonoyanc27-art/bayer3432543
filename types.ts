export type Dialect = 'es_es' | 'es_la';

export type SectionType =
  | 'sounds'
  | 'repeat'
  | 'minimal_pairs'
  | 'phrases'
  | 'reading'
  | 'twisters'
  | 'check'
  | 'vocabulary'
  | 'quizzes'
  | 'games'
  | 'progress';

export interface SoundLesson {
  id: string;
  letter: string;
  title: string;
  ruleExplanation: string;
  spainVsLatAmNote?: string;
  words: {
    spanish: string;
    transcriptionRu: string;
    stressedSyllable: string;
    tipRu: string;
  }[];
}

export interface MinimalPair {
  id: string;
  word1: {
    spanish: string;
    ipa: string;
    transcriptionRu: string;
    meaningTipRu: string;
  };
  word2: {
    spanish: string;
    ipa: string;
    transcriptionRu: string;
    meaningTipRu: string;
  };
  differenceExplanationRu: string;
}

export interface VocabularyWord {
  id: string;
  category: string;
  spanish: string;
  syllables: string[];
  stressedIndex: number; // index in syllables
  transcriptionRu: string;
  difficultSoundTipRu: string;
}

export interface PhraseItem {
  id: string;
  spanish: string;
  chunks: string[];
  transcriptionRu: string;
  stressGuideRu: string;
  intonationNoteRu: string;
}

export interface ShortText {
  id: string;
  title: string;
  fullSpanish: string;
  sentences: string[];
  difficultWords: string[];
}

export interface TongueTwister {
  id: string;
  title: string;
  targetSound: string;
  spanish: string;
  transcriptionRu: string;
  phoneticTipRu: string;
}

export interface QuizChoice {
  id: string;
  word: string;
  options: string[];
  correctIndex: number;
  explanationRu: string;
}

export interface QuizFindIncorrect {
  id: string;
  items: {
    word: string;
    transcriptionRu: string;
    isCorrectPronunciation: boolean;
  }[];
  incorrectIndex: number;
  explanationRu: string;
}

export interface AccentExercise {
  id: string;
  word: string;
  syllables: string[];
  correctStressedSyllableIndex: number;
  ruleExplanationRu: string;
}

export interface AudioAnalysisResult {
  accuracyScore: number;
  soundsScore: number;
  stressScore: number;
  fluencyScore: number;
  speedScore: number;
  overallGrade: string; // 'Отлично' | 'Хорошо' | 'Удовлетворительно' | 'Требуется тренировка'
  errorExplanation: string;
  letterHighlights: {
    part: string;
    status: 'green' | 'yellow' | 'red';
  }[];
  recognizedText?: string;
  fallbackNotice?: string;
}

export interface UserProgressData {
  attemptsCount: number;
  bestScore: number;
  scoresHistory: number[];
  masteredSounds: string[];
  problemLetters: string[];
  wordsWithErrors: string[];
  dailyStreak: number;
  lastActiveDate: string;
  completedExercises: string[];
}
