import React from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, ArrowRight } from 'lucide-react';

export const HeroSection: React.FC = () => (
  <section className="relative overflow-hidden min-h-[480px] sm:min-h-[560px] flex items-center">
    {/* Background image */}
    <img
      src="https://picsum.photos/seed/library-hero/1920/800"
      alt=""
      aria-hidden="true"
      className="absolute inset-0 w-full h-full object-cover"
    />
    {/* Gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-950/80 to-primary-900/40" />
    {/* Decorative red stripe */}
    <div className="absolute top-0 left-0 h-full w-1 bg-accent-700" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
      <div className="max-w-2xl">
        {/* Label */}
        <div className="flex items-center gap-2 mb-4">
          <div className="h-0.5 w-8 bg-accent-500" />
          <span className="text-accent-400 text-xs font-semibold uppercase tracking-widest">
            Hệ thống Thư viện Điện tử
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
          Thư viện Trung tâm{' '}
          <span className="text-yellow-400">Bồi dưỡng Chính trị</span>
          <br />
          <span className="text-2xl sm:text-3xl font-bold text-white/80">xã Nhà Bè</span>
        </h1>

        <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
          Kho tài liệu chính trị, lịch sử Đảng, tư tưởng Hồ Chí Minh và pháp luật phục vụ
          học viên, cán bộ trên địa bàn xã Nhà Bè, Huyện Nhà Bè, TP. Hồ Chí Minh.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-3">
          <Link
            to="/books"
            className="inline-flex items-center gap-2 bg-accent-700 hover:bg-accent-800
                       text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200
                       active:scale-[0.98] shadow-lg"
          >
            <Search size={18} />
            Tra cứu sách
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60
                       bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-3
                       rounded-lg transition-all duration-200"
          >
            <BookOpen size={18} />
            Giới thiệu thư viện
          </Link>
        </div>

        {/* Quick hint */}
        <p className="mt-6 text-white/40 text-xs flex items-center gap-1.5">
          <ArrowRight size={12} />
          Tìm kiếm theo tên sách, tác giả, chủ đề, hoặc vị trí kệ
        </p>
      </div>
    </div>
  </section>
);
