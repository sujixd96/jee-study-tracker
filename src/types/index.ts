export type Difficulty = 'sure-shot' | 'effort-based' | 'manageable';

export interface Chapter {
  id: string;
  name: string;
  difficulty: Difficulty;
  completed: boolean;
  completedDate: string | null;
  revisions: { date: string | null }[];
  notes: string;
}

export interface Subject {
  id: 'physics' | 'chemistry' | 'mathematics';
  name: string;
  color: string;
  chapters: Chapter[];
}

export interface LectureEntry {
  completed: boolean;
  subject: string | null;
}

export interface DailyEntry {
  date: string;
  lectures: LectureEntry[];
  questionsSolved: number;
  targetMet: boolean;
}

export interface HistoryRecord {
  date: string;
  lecturesCompleted: number;
  questionsSolved: number;
  targetMet: boolean;
  streakAtDate: number;
}

export interface Settings {
  theme: 'dark' | 'light';
  accentColor: string;
  dailyLectureTarget: number;
  dailyQuestionTarget: number;
  examDate: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate: string | null;
}

export interface AppState {
  subjects: Subject[];
  dailyTracker: DailyEntry;
  history: HistoryRecord[];
  settings: Settings;
  achievements: Achievement[];
  currentStreak: number;
  longestStreak: number;
  lastTrackedDate: string;
}

export type Action =
  | { type: 'TOGGLE_CHAPTER'; subjectId: string; chapterId: string; date?: string }
  | { type: 'UPDATE_REVISION'; subjectId: string; chapterId: string; revisionIndex: number; date: string | null }
  | { type: 'UPDATE_NOTES'; subjectId: string; chapterId: string; notes: string }
  | { type: 'TOGGLE_LECTURE'; index: number }
  | { type: 'UPDATE_LECTURE_SUBJECT'; index: number; subject: string | null }
  | { type: 'UPDATE_QUESTIONS'; count: number }
  | { type: 'RESET_DAILY_TRACKER' }
  | { type: 'ADD_HISTORY_RECORD'; record: HistoryRecord }
  | { type: 'UPDATE_SETTINGS'; settings: Partial<Settings> }
  | { type: 'LOAD_STATE'; state: AppState }
  | { type: 'RESET_ALL' }
  | { type: 'UPDATE_STREAK'; current: number; longest: number }
  | { type: 'UNLOCK_ACHIEVEMENT'; achievementId: string; date: string }
  | { type: 'CHECK_DAILY_ROLLOVER' };
