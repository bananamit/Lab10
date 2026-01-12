import { Habit } from '../types/habit';
import { CATEGORY_COLORS } from '../constants/categories';
import { getTodayDate, calculateStreak } from '../utils/date';
import { HabitHistory } from './HabitHistory';

interface HabitItemProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
}

export const HabitItem = ({ habit, onToggle, onEdit, onDelete }: HabitItemProps) => {
  const today = getTodayDate();
  const isCompletedToday = habit.completedDates.includes(today);
  const streak = calculateStreak(habit.completedDates);
  const categoryColor = CATEGORY_COLORS[habit.category];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-3 transition-smooth hover:shadow-lg">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className={`font-semibold text-lg ${isCompletedToday ? 'line-through text-gray-500 dark:text-gray-400' : ''}`}>
              {habit.name}
            </h3>
            <span className={`px-2 py-1 text-xs font-medium rounded border ${categoryColor}`}>
              {habit.category}
            </span>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-1 text-sm text-orange-600 dark:text-orange-400 mb-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{streak} día{streak !== 1 ? 's' : ''}</span>
            </div>
          )}
        </div>
        <div className="flex gap-2 ml-2">
          <button
            onClick={() => onToggle(habit.id)}
            className={`p-2 rounded-lg transition-smooth ${
              isCompletedToday
                ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
            aria-label={isCompletedToday ? 'Marcar como no completado' : 'Marcar como completado'}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isCompletedToday ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              )}
            </svg>
          </button>
          <button
            onClick={() => onEdit(habit)}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-smooth"
            aria-label="Editar hábito"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(habit.id)}
            className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-smooth"
            aria-label="Eliminar hábito"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
      <HabitHistory completedDates={habit.completedDates} habitName={habit.name} />
    </div>
  );
};
