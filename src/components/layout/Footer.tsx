import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { CENTER_INFO } from '../../utils/constants';

const QUICK_LINKS = [
  { to: '/', label: 'Trang chủ' },
  { to: '/books', label: 'Danh mục sách' },
  { to: '/about', label: 'Giới thiệu thư viện' },
  { to: '/news', label: 'Tin tức & Hoạt động' },
  { to: '/links', label: 'Liên kết thư viện' },
  { to: '/contact', label: 'Liên hệ' },
];

const RELATED_LINKS = [
  { label: 'Đảng Cộng sản Việt Nam', href: 'https://dangcongsan.vn' },
  { label: 'Học viện Chính trị QG HCM', href: 'https://hcma.vn' },
  { label: 'NXB Chính trị Quốc gia', href: 'https://nxbctqg.org.vn' },
  { label: 'Tạp chí Cộng sản', href: 'https://tapchicongsan.org.vn' },
];

export const Footer: React.FC = () => (
  <footer className="bg-primary-950 text-white mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* About */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <BookOpen size={18} />
            </div>
            <span className="font-bold text-sm">Thư viện TTBDCT Nhà Bè</span>
          </div>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Thư viện Trung tâm Bồi dưỡng Chính trị xã Nhà Bè phục vụ nhu cầu đọc sách, nghiên cứu
            tài liệu chính trị của học viên và cán bộ địa phương.
          </p>
          <div className="h-0.5 w-10 bg-accent-700 rounded" />
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white/80 mb-4">
            Liên kết nhanh
          </h3>
          <ul className="space-y-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-accent-600 shrink-0" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white/80 mb-4">
            Thông tin liên hệ
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5 text-sm text-white/60">
              <MapPin size={15} className="shrink-0 mt-0.5 text-accent-500" />
              {CENTER_INFO.address}
            </li>
            <li className="flex items-center gap-2.5 text-sm text-white/60">
              <Phone size={15} className="shrink-0 text-accent-500" />
              {CENTER_INFO.phone}
            </li>
            <li className="flex items-center gap-2.5 text-sm text-white/60">
              <Mail size={15} className="shrink-0 text-accent-500" />
              {CENTER_INFO.email}
            </li>
            <li className="flex items-start gap-2.5 text-sm text-white/60">
              <Clock size={15} className="shrink-0 mt-0.5 text-accent-500" />
              <span>
                T2–T6: {CENTER_INFO.openingHours.weekdays}<br />
                T7: {CENTER_INFO.openingHours.saturday}
              </span>
            </li>
          </ul>
        </div>

        {/* Related links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white/80 mb-4">
            Liên kết liên quan
          </h3>
          <ul className="space-y-2">
            {RELATED_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink size={12} className="shrink-0 text-accent-500" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>

    {/* Bottom bar */}
    <div className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-white/40 text-center sm:text-left">
          © {new Date().getFullYear()} Trung tâm Bồi dưỡng Chính trị xã Nhà Bè — Huyện Nhà Bè, TP. Hồ Chí Minh
        </p>
        <p className="text-xs text-white/30">
          Hệ thống tra cứu thư viện điện tử
        </p>
      </div>
    </div>
  </footer>
);
