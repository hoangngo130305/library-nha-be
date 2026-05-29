import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SectionHeader } from '../../components/ui/SectionHeader';

const HIGHLIGHTS = [
  'Tài liệu chính trị được cập nhật thường xuyên',
  'Phục vụ học viên và cán bộ địa phương miễn phí',
  'Không gian đọc sách yên tĩnh, thoải mái',
  'Hỗ trợ tra cứu và hướng dẫn tìm tài liệu',
  'Mở cửa 6 ngày/tuần phục vụ bạn đọc',
];

export const AboutSection: React.FC = () => (
  <section className="bg-gray-50 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="relative order-2 lg:order-1">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://picsum.photos/seed/library-about/800/550"
              alt="Thư viện Trung tâm Bồi dưỡng Chính trị xã Nhà Bè"
              className="w-full h-72 sm:h-96 object-cover"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -right-4 bg-primary-800 text-white rounded-xl px-5 py-3 shadow-lg hidden sm:block">
            <p className="text-2xl font-extrabold">15+</p>
            <p className="text-xs text-white/70">Năm hoạt động</p>
          </div>
          {/* Red accent */}
          <div className="absolute -top-3 -left-3 w-16 h-16 bg-accent-700 rounded-lg opacity-20" />
        </div>

        {/* Content */}
        <div className="order-1 lg:order-2">
          <SectionHeader
            accent="Giới thiệu"
            title="Trung tâm Bồi dưỡng Chính trị xã Nhà Bè"
            subtitle="Thư viện là cầu nối giữa tài liệu lý luận chính trị và học viên, góp phần nâng cao trình độ nhận thức cho cán bộ, đảng viên và nhân dân."
            className="mb-6"
          />

          <ul className="space-y-3 mb-8">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                <CheckCircle2 size={16} className="text-primary-700 shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 bg-primary-800 hover:bg-primary-900
                       text-white font-medium px-5 py-2.5 rounded-lg transition-all duration-200 text-sm"
          >
            Tìm hiểu thêm <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  </section>
);
