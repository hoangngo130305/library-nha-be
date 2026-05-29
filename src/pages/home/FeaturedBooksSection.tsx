import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BookCard } from '../../components/book/BookCard';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { FEATURED_BOOKS } from '../../data/books';

export const FeaturedBooksSection: React.FC = () => (
  <section className="bg-gray-50 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <SectionHeader
          accent="Nổi bật"
          title="Sách được đề xuất"
          subtitle="Tuyển chọn những tài liệu quan trọng phù hợp với chương trình bồi dưỡng chính trị."
        />
        <Link
          to="/books"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-800
                     hover:text-accent-700 transition-colors shrink-0"
        >
          Xem tất cả <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
        {FEATURED_BOOKS.slice(0, 5).map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  </section>
);
