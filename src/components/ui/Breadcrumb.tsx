import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-gray-500 flex-wrap">
    <Link to="/" className="flex items-center gap-1 hover:text-primary-800 transition-colors">
      <Home size={14} />
      <span className="sr-only">Trang chủ</span>
    </Link>
    {items.map((item, idx) => (
      <React.Fragment key={idx}>
        <ChevronRight size={14} className="text-gray-400 shrink-0" />
        {item.href && idx < items.length - 1 ? (
          <Link to={item.href} className="hover:text-primary-800 transition-colors truncate max-w-[180px]">
            {item.label}
          </Link>
        ) : (
          <span className="text-gray-800 font-medium truncate max-w-[220px]">{item.label}</span>
        )}
      </React.Fragment>
    ))}
  </nav>
);
