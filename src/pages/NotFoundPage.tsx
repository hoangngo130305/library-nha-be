import React from 'react';
import { Link } from 'react-router-dom';
import { BookX, Home, Search } from 'lucide-react';

const NotFoundPage: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
    <BookX size={80} strokeWidth={1} className="text-gray-200 mb-6" />
    <h1 className="text-6xl font-extrabold text-primary-950 mb-2">404</h1>
    <h2 className="text-xl font-bold text-gray-700 mb-3">Trang không tồn tại</h2>
    <p className="text-sm text-gray-400 max-w-sm mb-8">
      Trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.
    </p>
    <div className="flex flex-wrap justify-center gap-3">
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-primary-800 hover:bg-primary-900
                   text-white font-medium px-5 py-2.5 rounded-lg transition-colors text-sm"
      >
        <Home size={16} /> Về trang chủ
      </Link>
      <Link
        to="/books"
        className="inline-flex items-center gap-2 border border-gray-300 text-gray-600
                   hover:border-primary-400 hover:text-primary-700 px-5 py-2.5 rounded-lg
                   transition-colors text-sm"
      >
        <Search size={16} /> Tra cứu sách
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
