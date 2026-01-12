export type Category = 'Salud' | 'Estudio' | 'Trabajo' | 'Hogar' | 'Bienestar' | 'Otros';

export interface Habit {
  id: string;
  name: string;
  category: Category;
  completedDates: string[]; // Array de fechas en formato YYYY-MM-DD
  createdAt: string;
}

export interface HabitFormData {
  name: string;
  category: Category;
}
