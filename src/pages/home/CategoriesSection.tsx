import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Landmark, Star, FileText, Briefcase, Flag } from 'lucide-react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { CATEGORIES } from '../../data/categories';

const ICONS: Record<string, React.ReactNode> = {
  'chinh-tri': <Flag size={24} />,
  'lich-su-dang': <Landmark size={24} />,
  'tu-tuong-hcm': <Star size={24} />,
  'van-kien': <FileText size={24} />,
  'ky-nang-cong-tac': <Briefcase size={24} />,
  'phap-luat': <Scale size={24} />,
};

const COLORS: Record<string, { bg: string; icon: string; border: string }> = {
  'chinh-tri': { bg: 'bg-blue-50 hover:bg-blue-100', icon: 'text-blue-700', border: 'border-blue-200' },
  'lich-su-dang': { bg: 'bg-green-50 hover:bg-green-100', icon: 'text-green-700', border: 'border-green-200' },
  'tu-tuong-hcm': { bg: 'bg-yellow-50 hover:bg-yellow-100', icon: 'text-yellow-700', border: 'border-yellow-200' },
  'van-kien': { bg: 'bg-red-50 hover:bg-red-100', icon: 'text-red-700', border: 'border-red-200' },
  'ky-nang-cong-tac': { bg: 'bg-purple-50 hover:bg-purple-100', icon: 'text-purple-700', border: 'border-purple-200' },
  'phap-luat': { bg: 'bg-indigo-50 hover:bg-indigo-100', icon: 'text-indigo-700', border: 'border-indigo-200' },
};

export const CategoriesSection: React.FC = () => (
  <section className="bg-white py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        centered
        accent="Danh mục"
        title="Khám phá theo chủ đề"
        subtitle="Tài liệu được phân loại theo 6 chủ đề chính, giúp bạn tìm kiếm dễ dàng và nhanh chóng."
        className="mb-10"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map((cat) => {
          const colors = COLORS[cat.id] ?? { bg: 'bg-gray-50 hover:bg-gray-100', icon: 'text-gray-600', border: 'border-gray-200' };
          return (
            <Link
              key={cat.id}
              to={`/books?category=${cat.id}`}
              className={`flex flex-col items-center gap-3 p-5 rounded-xl border transition-all duration-200
                         cursor-pointer group ${colors.bg} ${colors.border}`}
            >
              <div className={`${colors.icon} group-hover:scale-110 transition-transform duration-200`}>
                {ICONS[cat.id]}
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-gray-800 leading-snug">{cat.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{cat.count} tài liệu</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);
