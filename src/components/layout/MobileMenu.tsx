import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, BookOpen, Home, Info, Newspaper, Link2, Phone, Library } from 'lucide-react';
import { cn } from '../../utils/cn';

const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ', icon: Home },
  { to: '/books', label: 'Danh mục sách', icon: Library },
  { to: '/about', label: 'Giới thiệu thư viện', icon: Info },
  { to: '/news', label: 'Tin tức & Hoạt động', icon: Newspaper },
  { to: '/links', label: 'Liên kết thư viện', icon: Link2 },
  { to: '/contact', label: 'Liên hệ', icon: Phone },
];

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={cn(
          'fixed top-0 right-0 z-50 h-full w-72 bg-white shadow-2xl flex flex-col lg:hidden',
          'transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu điều hướng"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-primary-950 text-white">
          <div className="flex items-center gap-2">
            <BookOpen size={20} />
            <span className="font-bold text-sm leading-tight">Thư viện TTBDCT Nhà Bè</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Đóng menu"
            className="p-1 rounded hover:bg-white/10 transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-4">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  'flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-primary-50 text-primary-800 border-r-4 border-primary-800'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-primary-800'
                )}
              >
                <Icon size={18} className={active ? 'text-primary-800' : 'text-gray-400'} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 bg-gray-50">
          <p className="text-xs text-gray-500 leading-relaxed">
            Trung tâm Bồi dưỡng Chính trị xã Nhà Bè<br />
            Huyện Nhà Bè, TP. Hồ Chí Minh
          </p>
        </div>
      </div>
    </>
  );
};
