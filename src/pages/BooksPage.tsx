import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookCardSkeleton } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { Pagination } from '../components/ui/Pagination';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { BookCard } from '../components/book/BookCard';
import { BookSearch } from '../components/book/BookSearch';
import { BookFilter } from '../components/book/BookFilter';
import { BOOKS } from '../data/books';
import { CATEGORIES } from '../data/categories';
import { useDebounce } from '../hooks/useDebounce';
import { usePagination } from '../hooks/usePagination';
import { ITEMS_PER_PAGE } from '../utils/constants';
import type { BookFilter as BookFilterType } from '../types/book';

const SKELETONS = Array.from({ length: 9 });

const BooksPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading] = useState(false);

  const [filter, setFilter] = useState<BookFilterType>({
    search: searchParams.get('q') ?? '',
    categoryId: searchParams.get('category') ?? '',
    availability: 'all',
  });

  const debouncedSearch = useDebounce(filter.search);

  const handleFilterChange = (partial: Partial<BookFilterType>) => {
    setFilter((prev) => {
      const next = { ...prev, ...partial };
      const params: Record<string, string> = {};
      if (next.search) params.q = next.search;
      if (next.categoryId) params.category = next.categoryId;
      setSearchParams(params, { replace: true });
      return next;
    });
  };

  const filteredBooks = useMemo(() => {
    const q = debouncedSearch.toLowerCase().trim();
    return BOOKS.filter((book) => {
      if (filter.categoryId && book.categoryId !== filter.categoryId) return false;
      if (filter.availability === 'available' && book.availableCopies === 0) return false;
      if (filter.availability === 'unavailable' && book.availableCopies > 0) return false;
      if (q) {
        return (
          book.title.toLowerCase().includes(q) ||
          book.author.toLowerCase().includes(q) ||
          book.tags.some((t) => t.toLowerCase().includes(q)) ||
          book.categoryName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [debouncedSearch, filter.categoryId, filter.availability]);

  const { page, totalPages, paginatedItems, goToPage } = usePagination(filteredBooks, ITEMS_PER_PAGE);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page header */}
      <div className="bg-primary-950 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Danh mục sách' }]} />
          <h1 className="text-2xl sm:text-3xl font-bold mt-3">Danh mục sách thư viện</h1>
          <p className="text-white/60 text-sm mt-1">
            Khám phá và tra cứu tài liệu chính trị, lịch sử Đảng và pháp luật.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search bar */}
        <div className="mb-6">
          <BookSearch
            value={filter.search}
            onChange={(val) => handleFilterChange({ search: val })}
          />
        </div>

        {/* Filter */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-card p-5 mb-8">
          <BookFilter
            filter={filter}
            categories={CATEGORIES}
            onFilterChange={handleFilterChange}
            totalResults={filteredBooks.length}
          />
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
            {SKELETONS.map((_, i) => <BookCardSkeleton key={i} />)}
          </div>
        ) : paginatedItems.length === 0 ? (
          <EmptyState
            title="Không tìm thấy sách phù hợp"
            description="Hãy thử tìm bằng từ khóa khác hoặc xóa bộ lọc hiện tại."
            action={
              <button
                onClick={() => handleFilterChange({ search: '', categoryId: '', availability: 'all' })}
                className="text-sm font-medium text-primary-800 border border-primary-800 hover:bg-primary-50 px-4 py-2 rounded-md transition-colors"
              >
                Xóa tất cả bộ lọc
              </button>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {paginatedItems.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center gap-2">
              <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
              <p className="text-xs text-gray-400">
                Hiển thị {(page - 1) * ITEMS_PER_PAGE + 1}–
                {Math.min(page * ITEMS_PER_PAGE, filteredBooks.length)} trong số {filteredBooks.length} kết quả
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BooksPage;
