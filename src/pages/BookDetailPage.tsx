import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  MapPin, User, Calendar, BookOpen, Hash, Tag,
  CheckCircle, XCircle, ArrowLeft, Bell,
} from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { BookCard } from '../components/book/BookCard';
import { useToast } from '../contexts/ToastContext';
import { BOOKS } from '../data/books';
import { getAvailabilityLabel } from '../utils/helpers';
import { cn } from '../utils/cn';

const CATEGORY_COLORS: Record<string, string> = {
  'van-kien': 'bg-red-100 text-red-800',
  'lich-su-dang': 'bg-green-100 text-green-800',
  'tu-tuong-hcm': 'bg-yellow-100 text-yellow-800',
  'chinh-tri': 'bg-blue-100 text-blue-800',
  'ky-nang-cong-tac': 'bg-purple-100 text-purple-800',
  'phap-luat': 'bg-indigo-100 text-indigo-800',
};

const FALLBACK_BG: Record<string, string> = {
  'van-kien': '#991b1b',
  'lich-su-dang': '#166534',
  'tu-tuong-hcm': '#92400e',
  'chinh-tri': '#1e40af',
  'ky-nang-cong-tac': '#6b21a8',
  'phap-luat': '#1e3a8a',
};

const BookDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { showToast } = useToast();
  const [imgError, setImgError] = useState(false);

  const book = BOOKS.find((b) => b.id === id);
  if (!book) return <Navigate to="/books" replace />;

  const availability = getAvailabilityLabel(book.availableCopies, book.totalCopies);
  const catColor = CATEGORY_COLORS[book.categoryId] ?? 'bg-gray-100 text-gray-700';
  const fallbackBg = FALLBACK_BG[book.categoryId] ?? '#374151';

  const related = BOOKS.filter(
    (b) => b.categoryId === book.categoryId && b.id !== book.id
  ).slice(0, 4);

  const handleRegister = () => {
    if (book.availableCopies === 0) {
      showToast('Sách hiện đã hết. Vui lòng quay lại sau hoặc liên hệ thư viện.', 'warning');
    } else {
      showToast('Đã ghi nhận yêu cầu mượn sách! Vui lòng đến thư viện để hoàn tất thủ tục.', 'success');
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-primary-950 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Danh mục sách', href: '/books' },
              { label: book.categoryName, href: `/books?category=${book.categoryId}` },
              { label: book.title },
            ]}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back link */}
        <Link
          to="/books"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-800 transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Quay lại danh sách sách
        </Link>

        {/* Main content */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
            {/* Cover */}
            <div className="lg:col-span-1 flex items-center justify-center p-8 bg-gray-50 border-b lg:border-b-0 lg:border-r border-gray-100">
              <div className="relative w-full max-w-[240px]">
                {!imgError ? (
                  <img
                    src={book.coverImage}
                    alt={`Bìa sách: ${book.title}`}
                    className="w-full aspect-[3/4] object-cover rounded-xl shadow-lg"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div
                    className="w-full aspect-[3/4] rounded-xl shadow-lg flex flex-col items-center justify-center p-6 text-center"
                    style={{ backgroundColor: fallbackBg }}
                  >
                    <BookOpen size={48} className="text-white/40 mb-4" />
                    <p className="text-white text-sm font-medium leading-snug">{book.title}</p>
                  </div>
                )}
                {book.isNew && (
                  <span className="absolute top-2 left-2 bg-accent-700 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                    MỚI
                  </span>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-2 p-6 sm:p-8">
              {/* Category + availability */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full', catColor)}>
                  {book.categoryName}
                </span>
                <span className={cn('inline-flex items-center gap-1 text-xs font-medium border rounded-full px-2.5 py-1', availability.color)}>
                  {book.availableCopies > 0
                    ? <CheckCircle size={13} />
                    : <XCircle size={13} />}
                  {availability.label}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-2">
                {book.title}
              </h1>

              {/* Info grid */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 text-sm">
                <InfoRow icon={<User size={15} />} label="Tác giả" value={book.author} />
                <InfoRow icon={<Calendar size={15} />} label="Năm xuất bản" value={book.publishYear.toString()} />
                <InfoRow icon={<BookOpen size={15} />} label="Nhà xuất bản" value={book.publisher} />
                <InfoRow icon={<Hash size={15} />} label="Số trang" value={`${book.pages} trang`} />
                {book.isbn && <InfoRow icon={<Hash size={15} />} label="ISBN" value={book.isbn} />}
                <InfoRow
                  icon={<MapPin size={15} />}
                  label="Vị trí kệ"
                  value={book.shelfLocation}
                  highlight
                />
              </dl>

              {/* Tags */}
              {book.tags.length > 0 && (
                <div className="mt-5 flex items-start gap-2 flex-wrap">
                  <Tag size={14} className="text-gray-400 mt-0.5 shrink-0" />
                  {book.tags.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  variant={book.availableCopies > 0 ? 'primary' : 'outline'}
                  onClick={handleRegister}
                  className="gap-2"
                >
                  <Bell size={16} />
                  {book.availableCopies > 0 ? 'Đăng ký mượn sách' : 'Thông báo khi có sách'}
                </Button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-gray-300 text-gray-600
                             hover:border-primary-400 hover:text-primary-700 px-4 py-2 text-sm
                             font-medium rounded-md transition-colors"
                >
                  Liên hệ thư viện
                </Link>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border-t border-gray-100 p-6 sm:p-8">
            <h2 className="text-base font-bold text-gray-900 mb-3">Mô tả tài liệu</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{book.description}</p>
          </div>
        </div>

        {/* Related books */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Sách liên quan</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {related.map((b) => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function InfoRow({
  icon,
  label,
  value,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-gray-400 shrink-0 mt-0.5">{icon}</span>
      <div>
        <dt className="text-xs text-gray-400 font-medium">{label}</dt>
        <dd className={cn('font-semibold', highlight ? 'text-primary-800' : 'text-gray-800')}>{value}</dd>
      </div>
    </div>
  );
}

export default BookDetailPage;
