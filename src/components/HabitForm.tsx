import { useState, FormEvent } from 'react';
import { Category, HabitFormData } from '../types/habit';
import { CATEGORIES } from '../constants/categories';

interface HabitFormProps {
  onSubmit: (data: HabitFormData) => void;
  initialData?: HabitFormData;
  onCancel?: () => void;
}

export const HabitForm = ({ onSubmit, initialData, onCancel }: HabitFormProps) => {
  const [name, setName] = useState(initialData?.name || '');
  const [category, setCategory] = useState<Category>(initialData?.category || 'Otros');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit({ name: name.trim(), category });
      setName('');
      setCategory('Otros');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-4">
      <div className="mb-4">
        <label htmlFor="habit-name" className="block text-sm font-medium mb-2">
          Nombre del hábito
        </label>
        <input
          id="habit-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej: Beber 2L de agua"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-smooth"
          required
        />
      </div>
      <div className="mb-4">
        <label htmlFor="habit-category" className="block text-sm font-medium mb-2">
          Categoría
        </label>
        <select
          id="habit-category"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-smooth"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-smooth"
        >
          {initialData ? 'Actualizar' : 'Agregar'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-smooth"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};
