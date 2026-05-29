import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { SectionHeader } from '../components/ui/SectionHeader';
import { LIBRARY_LINKS, LINK_CATEGORIES } from '../data/links';

const LinksPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tất cả');

  const allCategories = ['Tất cả', ...LINK_CATEGORIES];

  const filtered =
    activeCategory === 'Tất cả'
      ? LIBRARY_LINKS
      : LIBRARY_LINKS.filter((l) => l.category === activeCategory);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-primary-950 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Liên kết thư viện' }]} />
          <h1 className="text-2xl sm:text-3xl font-bold mt-3">Liên kết thư viện</h1>
          <p className="text-white/60 text-sm mt-1">
            Các thư viện, cổng thông tin và nguồn tài liệu hữu ích liên quan.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionHeader
          accent="Liên kết"
          title="Nguồn tài liệu tham khảo"
          subtitle="Tổng hợp các thư viện, cổng thông tin và nguồn học liệu chính trị uy tín phục vụ nghiên cứu."
          className="mb-8"
        />

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {allCategories.map((cat) => (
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

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target={link.url !== '#' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="group bg-white rounded-xl border border-gray-100 shadow-card hover:shadow-card-hover
                         transition-all duration-200 p-5 flex flex-col gap-4"
            >
              {/* Logo + name */}
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-xl ${link.logoColor} flex items-center justify-center shrink-0 text-white font-bold text-sm`}
                >
                  {link.logoText}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-accent-700 mb-0.5">{link.category}</p>
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-primary-800 transition-colors leading-snug">
                    {link.name}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-gray-500 leading-relaxed flex-1">{link.description}</p>

              <div className="flex items-center gap-1 text-xs font-medium text-primary-700 group-hover:gap-2 transition-all">
                <ExternalLink size={13} />
                {link.url === '#' ? 'Sắp ra mắt' : 'Truy cập'}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LinksPage;
