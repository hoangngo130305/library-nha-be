import React, { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Calendar, Tag, ArrowLeft, User } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { NewsCard } from '../components/news/NewsCard';
import { NEWS } from '../data/news';
import { formatDate } from '../utils/helpers';

const NewsDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [imgError, setImgError] = useState(false);

  const article = NEWS.find((n) => n.id === id);
  if (!article) return <Navigate to="/news" replace />;

  const related = NEWS.filter((n) => n.id !== id).slice(0, 3);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-primary-950 text-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Tin tức & Hoạt động', href: '/news' },
              { label: article.title },
            ]}
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          to="/news"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-800 transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Quay lại tin tức
        </Link>

        <article className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
          <img
            src={imgError ? 'https://picsum.photos/seed/fallback/1200/500' : article.image}
            alt={article.title}
            className="w-full h-64 sm:h-80 object-cover"
            onError={() => setImgError(true)}
          />
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 mb-4 text-sm text-gray-500">
              <span className="flex items-center gap-1 text-accent-700 font-semibold">
                <Tag size={14} /> {article.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} /> {formatDate(article.date)}
              </span>
              <span className="flex items-center gap-1">
                <User size={14} /> {article.author}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-4">
              {article.title}
            </h1>
            <div className="prose max-w-none">
              <p className="text-base text-gray-600 leading-relaxed font-medium mb-4">
                {article.excerpt}
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Đây là bài viết mẫu về hoạt động của Thư viện Trung tâm Bồi dưỡng Chính trị xã Nhà Bè.
                Nội dung chi tiết sẽ được cập nhật khi hệ thống kết nối với backend.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mt-4">
                Trung tâm Bồi dưỡng Chính trị xã Nhà Bè luôn nỗ lực tổ chức các hoạt động
                thiết thực, góp phần nâng cao trình độ lý luận chính trị cho cán bộ, đảng viên
                và nhân dân trên địa bàn. Thư viện đóng vai trò quan trọng trong việc cung cấp
                nguồn tài liệu phong phú và chất lượng cho công tác học tập, nghiên cứu.
              </p>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Tin tức khác</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((a) => <NewsCard key={a.id} article={a} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsDetailPage;
