import { useState, useEffect } from 'react';
import { Habit, Category, HabitFormData } from './types/habit';
import { getHabitsFromStorage, saveHabitsToStorage } from './utils/storage';
import { getTodayDate } from './utils/date';
import { HabitForm } from './components/HabitForm';
import { HabitList } from './components/HabitList';
import { CategoryFilter } from './components/CategoryFilter';
import { ThemeToggle } from './components/ThemeToggle';

function App() {
  const [habits, setHabits] = useState<Habit[]>(getHabitsFromStorage());
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todas'>('Todas');
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    saveHabitsToStorage(habits);
  }, [habits]);

  const handleAddHabit = (formData: HabitFormData) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name: formData.name,
      category: formData.category,
      completedDates: [],
      createdAt: new Date().toISOString(),
    };
    setHabits([...habits, newHabit]);
    setShowForm(false);
  };

  const handleUpdateHabit = (formData: HabitFormData) => {
    if (!editingHabit) return;

    setHabits(
      habits.map((habit) =>
        habit.id === editingHabit.id
          ? { ...habit, name: formData.name, category: formData.category }
          : habit
      )
    );
    setEditingHabit(null);
    setShowForm(false);
  };

  const handleEditHabit = (habit: Habit) => {
    setEditingHabit(habit);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingHabit(null);
    setShowForm(false);
  };

  const handleDeleteHabit = (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este hábito?')) {
      setHabits(habits.filter((habit) => habit.id !== id));
    }
  };

  const handleToggleHabit = (id: string) => {
    const today = getTodayDate();
    setHabits(
      habits.map((habit) => {
        if (habit.id !== id) return habit;

        const isCompletedToday = habit.completedDates.includes(today);
        const newCompletedDates = isCompletedToday
          ? habit.completedDates.filter((date) => date !== today)
          : [...habit.completedDates, today];

        return {
          ...habit,
          completedDates: newCompletedDates,
        };
      })
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Rastreador de Hábitos
          </h1>
          <ThemeToggle />
        </header>

        <div className="mb-6">
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition-smooth shadow-md hover:shadow-lg"
            >
              + Agregar Nuevo Hábito
            </button>
          ) : (
            <HabitForm
              onSubmit={editingHabit ? handleUpdateHabit : handleAddHabit}
              initialData={editingHabit ? { name: editingHabit.name, category: editingHabit.category } : undefined}
              onCancel={handleCancelEdit}
            />
          )}
        </div>

        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <HabitList
          habits={habits}
          selectedCategory={selectedCategory}
          onToggle={handleToggleHabit}
          onEdit={handleEditHabit}
          onDelete={handleDeleteHabit}
        />
      </div>
    </div>
  );
}

export default App;
