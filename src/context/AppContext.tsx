import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { AppState, Action } from '@/types';
import { defaultSubjects, defaultAchievements } from '@/data/chapters';
import { format } from 'date-fns';

const STORAGE_KEY = 'jee-study-tracker-v1';

const today = format(new Date(), 'yyyy-MM-dd');

const getDefaultState = (): AppState => ({
  subjects: JSON.parse(JSON.stringify(defaultSubjects)),
  dailyTracker: {
    date: today,
    lectures: [
      { completed: false, subject: null },
      { completed: false, subject: null },
      { completed: false, subject: null },
    ],
    questionsSolved: 0,
    targetMet: false,
  },
  history: [],
  settings: {
    theme: 'dark',
    accentColor: '#24d0f2',
    dailyLectureTarget: 3,
    dailyQuestionTarget: 20,
    examDate: '2026-10-31',
  },
  achievements: JSON.parse(JSON.stringify(defaultAchievements)),
  currentStreak: 0,
  longestStreak: 0,
  lastTrackedDate: today,
});

const loadState = (): AppState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...getDefaultState(), ...parsed, subjects: parsed.subjects || getDefaultState().subjects };
    }
  } catch {
    // ignore
  }
  return getDefaultState();
};

const saveState = (state: AppState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'TOGGLE_CHAPTER': {
      const newSubjects = state.subjects.map((s) => {
        if (s.id !== action.subjectId) return s;
        return {
          ...s,
          chapters: s.chapters.map((c) => {
            if (c.id !== action.chapterId) return c;
            const newCompleted = !c.completed;
            return {
              ...c,
              completed: newCompleted,
              completedDate: newCompleted ? (action.date || today) : null,
            };
          }),
        };
      });
      return { ...state, subjects: newSubjects };
    }
    case 'UPDATE_REVISION': {
      const newSubjects = state.subjects.map((s) => {
        if (s.id !== action.subjectId) return s;
        return {
          ...s,
          chapters: s.chapters.map((c) => {
            if (c.id !== action.chapterId) return c;
            const newRevisions = [...c.revisions];
            newRevisions[action.revisionIndex] = { date: action.date };
            return { ...c, revisions: newRevisions };
          }),
        };
      });
      return { ...state, subjects: newSubjects };
    }
    case 'UPDATE_NOTES': {
      const newSubjects = state.subjects.map((s) => {
        if (s.id !== action.subjectId) return s;
        return {
          ...s,
          chapters: s.chapters.map((c) => {
            if (c.id !== action.chapterId) return c;
            return { ...c, notes: action.notes };
          }),
        };
      });
      return { ...state, subjects: newSubjects };
    }
    case 'TOGGLE_LECTURE': {
      const newLectures = [...state.dailyTracker.lectures];
      newLectures[action.index] = {
        ...newLectures[action.index],
        completed: !newLectures[action.index].completed,
      };
      const lecturesDone = newLectures.filter((l) => l.completed).length;
      const targetMet = lecturesDone >= state.settings.dailyLectureTarget && state.dailyTracker.questionsSolved >= state.settings.dailyQuestionTarget;
      return {
        ...state,
        dailyTracker: { ...state.dailyTracker, lectures: newLectures, targetMet },
      };
    }
    case 'UPDATE_LECTURE_SUBJECT': {
      const newLectures = [...state.dailyTracker.lectures];
      newLectures[action.index] = { ...newLectures[action.index], subject: action.subject };
      return { ...state, dailyTracker: { ...state.dailyTracker, lectures: newLectures } };
    }
    case 'UPDATE_QUESTIONS': {
      const targetMet = state.dailyTracker.lectures.filter((l) => l.completed).length >= state.settings.dailyLectureTarget && action.count >= state.settings.dailyQuestionTarget;
      return {
        ...state,
        dailyTracker: { ...state.dailyTracker, questionsSolved: action.count, targetMet },
      };
    }
    case 'RESET_DAILY_TRACKER': {
      return {
        ...state,
        dailyTracker: {
          date: today,
          lectures: [
            { completed: false, subject: null },
            { completed: false, subject: null },
            { completed: false, subject: null },
          ],
          questionsSolved: 0,
          targetMet: false,
        },
      };
    }
    case 'ADD_HISTORY_RECORD': {
      const filtered = state.history.filter((h) => h.date !== action.record.date);
      return { ...state, history: [action.record, ...filtered] };
    }
    case 'UPDATE_SETTINGS': {
      return { ...state, settings: { ...state.settings, ...action.settings } };
    }
    case 'LOAD_STATE': {
      return action.state;
    }
    case 'RESET_ALL': {
      return getDefaultState();
    }
    case 'UPDATE_STREAK': {
      return { ...state, currentStreak: action.current, longestStreak: action.longest };
    }
    case 'UNLOCK_ACHIEVEMENT': {
      const newAchievements = state.achievements.map((a) =>
        a.id === action.achievementId ? { ...a, unlocked: true, unlockedDate: action.date } : a
      );
      return { ...state, achievements: newAchievements };
    }
    case 'CHECK_DAILY_ROLLOVER': {
      const now = format(new Date(), 'yyyy-MM-dd');
      if (state.lastTrackedDate !== now) {
        const oldTracker = state.dailyTracker;
        const lecturesCompleted = oldTracker.lectures.filter((l) => l.completed).length;
        const newRecord: import('@/types').HistoryRecord = {
          date: state.lastTrackedDate,
          lecturesCompleted,
          questionsSolved: oldTracker.questionsSolved,
          targetMet: oldTracker.targetMet,
          streakAtDate: state.currentStreak,
        };
        return {
          ...state,
          lastTrackedDate: now,
          history: [newRecord, ...state.history.filter((h) => h.date !== state.lastTrackedDate)],
          dailyTracker: {
            date: now,
            lectures: [
              { completed: false, subject: null },
              { completed: false, subject: null },
              { completed: false, subject: null },
            ],
            questionsSolved: 0,
            targetMet: false,
          },
        };
      }
      return state;
    }
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, null, () => {
    const loaded = loadState();
    return loaded;
  });

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    dispatch({ type: 'CHECK_DAILY_ROLLOVER' });
    const interval = setInterval(() => {
      dispatch({ type: 'CHECK_DAILY_ROLLOVER' });
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.settings.theme);
  }, [state.settings.theme]);

  const checkAchievements = useCallback(() => {
    const totalChapters = state.subjects.reduce((sum, s) => sum + s.chapters.length, 0);
    const completedChapters = state.subjects.reduce(
      (sum, s) => sum + s.chapters.filter((c) => c.completed).length,
      0
    );
    const pct = completedChapters / totalChapters;

    const toUnlock: string[] = [];
    if (state.currentStreak >= 7) toUnlock.push('streak-7');
    if (state.currentStreak >= 30) toUnlock.push('streak-30');
    if (pct >= 0.5) toUnlock.push('syllabus-50');
    if (pct >= 0.75) toUnlock.push('syllabus-75');
    if (pct >= 1) toUnlock.push('syllabus-100');

    toUnlock.forEach((id) => {
      const ach = state.achievements.find((a) => a.id === id);
      if (ach && !ach.unlocked) {
        dispatch({ type: 'UNLOCK_ACHIEVEMENT', achievementId: id, date: today });
      }
    });
  }, [state.currentStreak, state.subjects, state.achievements]);

  useEffect(() => {
    checkAchievements();
  }, [checkAchievements]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
