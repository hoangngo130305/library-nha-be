import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import type { NewsArticle } from '../../types/news';
import { formatDate } from '../../utils/helpers';
import { cn } from '../../utils/cn';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'default' | 'featured' | 'compact';
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'default' }) => {
  const [imgError, setImgError] = useState(false);

  if (variant === 'featured') {
    return (
      <Link
        to={`/news/${article.id}`}
        className="group relative overflow-hidden rounded-xl shadow-card-hover block h-full min-h-[380px]"
      >
        <img
          src={imgError ? 'https://picsum.photos/seed/fallback/800/450' : article.image}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <span className="inline-block bg-accent-700 text-white text-[11px] font-semibold px-2.5 py-1 rounded mb-3">
            {article.category}
          </span>
          <h3 className="text-xl font-bold leading-snug mb-2 group-hover:text-yellow-300 transition-colors">
            {article.title}
          </h3>
          <p className="text-sm text-white/75 line-clamp-2 mb-3">{article.excerpt}</p>
          <div className="flex items-center gap-1 text-xs text-white/60">
            <Calendar size={12} />
            {formatDate(article.date)}
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link
        to={`/news/${article.id}`}
        className="group flex gap-4 items-start py-4 border-b border-gray-100 last:border-0"
      >
        <img
          src={imgError ? 'https://picsum.photos/seed/fallback/120/80' : article.image}
          alt={article.title}
          className="w-20 h-14 object-cover rounded-lg shrink-0 bg-gray-100"
          onError={() => setImgError(true)}
        />
        <div className="min-w-0">
          <p className="text-xs text-accent-700 font-medium mb-1">{article.category}</p>
          <h4 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-primary-800 transition-colors leading-snug">
            {article.title}
          </h4>
          <p className="text-xs text-gray-400 mt-1">{formatDate(article.date)}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/news/${article.id}`}
      className={cn(
        'group bg-white rounded-xl border border-gray-100 shadow-card hover:shadow-card-hover',
        'transition-all duration-250 overflow-hidden flex flex-col'
      )}
    >
      <div className="relative overflow-hidden h-48 bg-gray-100">
        <img
          src={imgError ? 'https://picsum.photos/seed/fallback/800/450' : article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={() => setImgError(true)}
          loading="lazy"
        />
      </div>
      <div className="flex flex-col flex-1 p-5 gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-accent-700">
            <Tag size={11} />
            {article.category}
          </span>
          <span className="text-gray-300">·</span>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Calendar size={11} />
            {formatDate(article.date)}
          </span>
        </div>
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug group-hover:text-primary-800 transition-colors">
          {article.title}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-3 flex-1">{article.excerpt}</p>
        <div className="flex items-center gap-1 text-xs font-medium text-primary-700 mt-2 group-hover:gap-2 transition-all">
          Xem chi tiết <ArrowRight size={12} />
        </div>
      </div>
    </Link>
  );
};
