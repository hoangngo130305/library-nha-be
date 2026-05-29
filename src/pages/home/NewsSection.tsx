import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NewsCard } from '../../components/news/NewsCard';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { NEWS } from '../../data/news';

export const NewsSection: React.FC = () => {
  const [featured, ...rest] = NEWS;
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <SectionHeader
            accent="Hoạt động"
            title="Tin tức & Hoạt động thư viện"
            subtitle="Cập nhật các hoạt động đào tạo, bổ sung sách và sự kiện mới nhất từ Trung tâm."
          />
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-800
                       hover:text-accent-700 transition-colors shrink-0"
          >
            Tất cả tin tức <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured */}
          <div className="lg:col-span-1">
            <NewsCard article={featured} variant="featured" />
          </div>
          {/* Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rest.slice(0, 4).map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
