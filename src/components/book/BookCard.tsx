import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, MapPin, User } from 'lucide-react';
import type { Book } from '../../types/book';
import { getAvailabilityLabel } from '../../utils/helpers';
import { cn } from '../../utils/cn';

const CATEGORY_COLORS: Record<string, string> = {
  'van-kien': 'bg-red-100 text-red-800',
  'lich-su-dang': 'bg-green-100 text-green-800',
  'tu-tuong-hcm': 'bg-yellow-100 text-yellow-800',
  'chinh-tri': 'bg-blue-100 text-blue-800',
  'ky-nang-cong-tac': 'bg-purple-100 text-purple-800',
  'phap-luat': 'bg-indigo-100 text-indigo-800',
};

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const [imgError, setImgError] = useState(false);
  const availability = getAvailabilityLabel(book.availableCopies, book.totalCopies);
  const catColor = CATEGORY_COLORS[book.categoryId] ?? 'bg-gray-100 text-gray-700';

  return (
    <Link
      to={`/books/${book.id}`}
      className="group bg-white rounded-xl border border-gray-100 shadow-card hover:shadow-card-hover
                 transition-all duration-250 overflow-hidden flex flex-col"
    >
      {/* Cover image */}
      <div className="relative overflow-hidden bg-gray-100 aspect-[3/4] w-full">
        {!imgError ? (
          <img
            src={book.coverImage}
            alt={`Bìa sách: ${book.title}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <BookCoverFallback title={book.title} categoryId={book.categoryId} />
        )}
        {book.isNew && (
          <span className="absolute top-2 left-2 bg-accent-700 text-white text-[10px] font-bold px-2 py-0.5 rounded">
            MỚI
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <span className={cn('self-start text-[11px] font-semibold px-2 py-0.5 rounded-full', catColor)}>
          {book.categoryName}
        </span>

        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug group-hover:text-primary-800 transition-colors">
          {book.title}
        </h3>

        <div className="flex items-center gap-1 text-xs text-gray-500 mt-auto pt-1">
          <User size={12} className="shrink-0" />
          <span className="truncate">{book.author}</span>
        </div>

        <div className="flex items-center gap-1 text-xs text-gray-400">
          <MapPin size={12} className="shrink-0" />
          <span className="truncate">{book.shelfLocation}</span>
        </div>

        <div className={cn('mt-2 inline-flex self-start items-center gap-1 text-xs font-medium border rounded-full px-2.5 py-1', availability.color)}>
          <BookOpen size={11} />
          {availability.label}
        </div>
      </div>
    </Link>
  );
};

const FALLBACK_BG: Record<string, string> = {
  'van-kien': '#991b1b',
  'lich-su-dang': '#166534',
  'tu-tuong-hcm': '#92400e',
  'chinh-tri': '#1e40af',
  'ky-nang-cong-tac': '#6b21a8',
  'phap-luat': '#1e3a8a',
};

function BookCoverFallback({ title, categoryId }: { title: string; categoryId: string }) {
  const bg = FALLBACK_BG[categoryId] ?? '#374151';
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-4 text-center"
      style={{ backgroundColor: bg }}
    >
      <BookOpen size={40} className="text-white/40 mb-3" />
      <p className="text-white text-xs font-medium leading-snug line-clamp-4">{title}</p>
    </div>
  );
}
