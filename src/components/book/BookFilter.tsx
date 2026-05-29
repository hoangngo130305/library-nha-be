import React from 'react';
import { Filter } from 'lucide-react';
import type { BookFilter as BookFilterType } from '../../types/book';
import type { Category } from '../../types/category';
import { cn } from '../../utils/cn';

interface BookFilterProps {
  filter: BookFilterType;
  categories: Category[];
  onFilterChange: (filter: Partial<BookFilterType>) => void;
  totalResults: number;
}

const AVAILABILITY_OPTIONS = [
  { value: 'all', label: 'Tất cả' },
  { value: 'available', label: 'Còn sách' },
  { value: 'unavailable', label: 'Hết sách' },
] as const;

export const BookFilter: React.FC<BookFilterProps> = ({
  filter,
  categories,
  onFilterChange,
  totalResults,
}) => {
  const chipBase =
    'px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 cursor-pointer whitespace-nowrap';
  const chipActive = 'bg-primary-800 text-white border-primary-800';
  const chipInactive = 'bg-white text-gray-600 border-gray-300 hover:border-primary-400 hover:text-primary-700';

  return (
    <div className="space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Filter size={15} />
          <span>Bộ lọc</span>
        </div>
        <span className="text-sm text-gray-500">
          <strong className="text-gray-800">{totalResults}</strong> kết quả
        </span>
      </div>

      {/* Category filter */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Danh mục</p>
        <div className="flex flex-wrap gap-2">
          <button
            className={cn(chipBase, filter.categoryId === '' ? chipActive : chipInactive)}
            onClick={() => onFilterChange({ categoryId: '' })}
          >
            Tất cả
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={cn(chipBase, filter.categoryId === cat.id ? chipActive : chipInactive)}
              onClick={() => onFilterChange({ categoryId: cat.id })}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Availability filter */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Tình trạng</p>
        <div className="flex flex-wrap gap-2">
          {AVAILABILITY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              className={cn(chipBase, filter.availability === opt.value ? chipActive : chipInactive)}
              onClick={() => onFilterChange({ availability: opt.value })}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
