import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Phone } from 'lucide-react';

export const CTABanner: React.FC = () => (
  <section className="relative overflow-hidden bg-primary-950 py-16">
    {/* Decorative elements */}
    <div className="absolute top-0 left-0 w-64 h-64 bg-accent-700/10 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-800/30 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <span className="inline-block bg-accent-700/20 text-accent-400 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
        Hành động ngay
      </span>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4">
        Nâng cao kiến thức lý luận chính trị<br className="hidden sm:block" />
        cùng Thư viện Trung tâm
      </h2>
      <p className="text-white/60 text-base max-w-xl mx-auto mb-8">
        Tìm kiếm tài liệu, tra cứu vị trí kệ và chuẩn bị trước khi đến thư viện.
        Hoàn toàn miễn phí cho học viên và cán bộ địa phương.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/books"
          className="inline-flex items-center gap-2 bg-accent-700 hover:bg-accent-800
                     text-white font-semibold px-7 py-3 rounded-lg transition-all duration-200 active:scale-[0.98]"
        >
          <BookOpen size={18} />
          Tra cứu sách ngay
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60
                     bg-white/5 hover:bg-white/10 text-white font-medium px-7 py-3
                     rounded-lg transition-all duration-200"
        >
          <Phone size={18} />
          Liên hệ thư viện
        </Link>
      </div>
    </div>
  </section>
);
