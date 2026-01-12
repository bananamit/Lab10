import { getLast7Days, getDayName, getDayNumber } from '../utils/date';

interface HabitHistoryProps {
  completedDates: string[];
  habitName: string;
}

export const HabitHistory = ({ completedDates, habitName }: HabitHistoryProps) => {
  const last7Days = getLast7Days();

  return (
    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
      <h4 className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">
        Últimos 7 días
      </h4>
      <div className="flex gap-1">
        {last7Days.map((date) => {
          const isCompleted = completedDates.includes(date);
          const isToday = date === last7Days[last7Days.length - 1];
          
          return (
            <div
              key={date}
              className="flex-1 flex flex-col items-center"
              title={`${getDayName(date)} ${getDayNumber(date)} - ${isCompleted ? 'Completado' : 'No completado'}`}
            >
              <span className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                {getDayName(date)}
              </span>
              <div
                className={`w-full aspect-square rounded-lg transition-smooth ${
                  isCompleted
                    ? 'bg-green-500 dark:bg-green-600'
                    : 'bg-gray-200 dark:bg-gray-700'
                } ${isToday ? 'ring-2 ring-blue-400 dark:ring-blue-500' : ''}`}
              />
              <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {getDayNumber(date)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
