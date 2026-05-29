import React from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '../ui/Input';

interface BookSearchProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export const BookSearch: React.FC<BookSearchProps> = ({
  value,
  onChange,
  placeholder = 'Tìm kiếm tên sách, tác giả...',
}) => (
  <div className="relative">
    <Input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      leftIcon={<Search size={16} />}
      rightIcon={
        value ? (
          <button
            onClick={() => onChange('')}
            className="pointer-events-auto text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Xóa tìm kiếm"
          >
            <X size={16} />
          </button>
        ) : null
      }
      className="py-2.5 text-base"
    />
  </div>
);
