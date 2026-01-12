import { Category } from '../types/habit';
import { CATEGORIES } from '../constants/categories';

interface CategoryFilterProps {
  selectedCategory: Category | 'Todas';
  onCategoryChange: (category: Category | 'Todas') => void;
}

export const CategoryFilter = ({ selectedCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={() => onCategoryChange('Todas')}
        className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
          selectedCategory === 'Todas'
            ? 'bg-blue-500 text-white dark:bg-blue-600'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
        }`}
      >
        Todas
      </button>
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
            selectedCategory === category
              ? 'bg-blue-500 text-white dark:bg-blue-600'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};
