import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Menu, Star } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import { cn } from '../../utils/cn';

const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ' },
  { to: '/books', label: 'Danh mục sách' },
  { to: '/about', label: 'Giới thiệu' },
  { to: '/news', label: 'Tin tức' },
  { to: '/links', label: 'Liên kết' },
  { to: '/contact', label: 'Liên hệ' },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      {/* Top announcement strip */}
      <div className="bg-accent-700 text-white text-xs text-center py-1.5 px-4 hidden sm:block">
        <span className="flex items-center justify-center gap-2">
          <Star size={11} />
          Chào mừng đến Thư viện Trung tâm Bồi dưỡng Chính trị xã Nhà Bè — Phục vụ học viên và cán bộ địa phương
          <Star size={11} />
        </span>
      </div>

      {/* Main header */}
      <header
        className={cn(
          'sticky top-0 z-30 w-full bg-primary-950 transition-shadow duration-200',
          scrolled && 'shadow-lg'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 shrink-0 group"
              aria-label="Về trang chủ"
            >
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <BookOpen size={20} className="text-white" />
              </div>
              <div className="hidden sm:block leading-tight">
                <p className="text-white font-bold text-sm">Thư viện TTBDCT</p>
                <p className="text-white/60 text-[11px]">xã Nhà Bè, TP.HCM</p>
              </div>
              <div className="block sm:hidden">
                <p className="text-white font-bold text-sm leading-none">TV Nhà Bè</p>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Điều hướng chính">
              {NAV_ITEMS.map(({ to, label }) => {
                const active = to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    className={cn(
                      'px-3 py-2 rounded-md text-sm font-medium transition-all duration-150',
                      active
                        ? 'bg-white/15 text-white'
                        : 'text-white/75 hover:bg-white/10 hover:text-white'
                    )}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            {/* CTA + hamburger */}
            <div className="flex items-center gap-2">
              <Link
                to="/books"
                className="hidden sm:inline-flex items-center gap-1.5 bg-accent-700 hover:bg-accent-800
                           text-white text-xs font-semibold px-4 py-2 rounded-md transition-colors"
              >
                <BookOpen size={14} />
                Tra cứu sách
              </Link>
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Mở menu"
                className="lg:hidden p-2 rounded-md text-white/80 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>

        {/* Active page indicator line */}
        <div className="h-0.5 bg-accent-700 opacity-60" />
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};
