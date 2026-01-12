import { Habit, Category } from '../types/habit';
import { HabitItem } from './HabitItem';

interface HabitListProps {
  habits: Habit[];
  selectedCategory: Category | 'Todas';
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
}

export const HabitList = ({ habits, selectedCategory, onToggle, onEdit, onDelete }: HabitListProps) => {
  const filteredHabits = selectedCategory === 'Todas'
    ? habits
    : habits.filter(habit => habit.category === selectedCategory);

  const groupedHabits = filteredHabits.reduce((acc, habit) => {
    if (!acc[habit.category]) {
      acc[habit.category] = [];
    }
    acc[habit.category].push(habit);
    return acc;
  }, {} as Record<Category, Habit[]>);

  const categoriesToShow = selectedCategory === 'Todas'
    ? Object.keys(groupedHabits) as Category[]
    : [selectedCategory];

  if (filteredHabits.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          {selectedCategory === 'Todas' 
            ? 'No hay hábitos registrados. ¡Agrega uno para comenzar!'
            : `No hay hábitos en la categoría "${selectedCategory}".`}
        </p>
      </div>
    );
  }

  return (
    <div>
      {categoriesToShow.map((category) => {
        const categoryHabits = groupedHabits[category] || [];
        if (categoryHabits.length === 0) return null;

        return (
          <div key={category} className="mb-6">
            {selectedCategory === 'Todas' && (
              <h2 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-200">
                {category}
              </h2>
            )}
            <div>
              {categoryHabits.map((habit) => (
                <HabitItem
                  key={habit.id}
                  habit={habit}
                  onToggle={onToggle}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
