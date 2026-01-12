import { Habit } from '../types/habit';

const STORAGE_KEY = 'habits';
const THEME_KEY = 'theme';

export const getHabitsFromStorage = (): Habit[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading habits from storage:', error);
    return [];
  }
};

export const saveHabitsToStorage = (habits: Habit[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error('Error saving habits to storage:', error);
  }
};

export const getThemeFromStorage = (): 'light' | 'dark' => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    return (stored === 'dark' || stored === 'light') ? stored : 'light';
  } catch (error) {
    return 'light';
  }
};

export const saveThemeToStorage = (theme: 'light' | 'dark'): void => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme to storage:', error);
  }
};
