import React, { useState, useMemo } from 'react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { NewsCard } from '../components/news/NewsCard';
import { EmptyState } from '../components/ui/EmptyState';
import { Input } from '../components/ui/Input';
import { NEWS } from '../data/news';
import { Search } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';

const ALL_CATEGORIES = ['Tất cả', ...Array.from(new Set(NEWS.map((n) => n.category)))];

const NewsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const debouncedSearch = useDebounce(search);

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase().trim();
    return NEWS.filter((n) => {
      if (activeCategory !== 'Tất cả' && n.category !== activeCategory) return false;
      if (q) return n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q);
      return true;
    });
  }, [debouncedSearch, activeCategory]);

  const [featured, ...rest] = filtered;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-primary-950 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Tin tức & Hoạt động' }]} />
          <h1 className="text-2xl sm:text-3xl font-bold mt-3">Tin tức & Hoạt động</h1>
          <p className="text-white/60 text-sm mt-1">Cập nhật các hoạt động mới nhất của Trung tâm Bồi dưỡng Chính trị xã Nhà Bè.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm kiếm tin tức..."
              leftIcon={<Search size={16} />}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  activeCategory === cat
                    ? 'bg-primary-800 text-white border-primary-800'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-primary-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="Không tìm thấy tin tức"
            description="Thử thay đổi từ khóa tìm kiếm hoặc chọn danh mục khác."
          />
        ) : (
          <>
            {/* Featured */}
            {featured && (
              <div className="mb-8">
                <NewsCard article={featured} variant="featured" />
              </div>
            )}
            {/* Grid */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {rest.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default NewsPage;
