import React from 'react';
import { BookMarked, LayoutGrid, Users, CalendarDays } from 'lucide-react';
import { LIBRARY_STATS } from '../../utils/constants';

const STATS = [
  {
    label: 'Đầu sách',
    value: LIBRARY_STATS.totalBooks + '+',
    icon: BookMarked,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    label: 'Danh mục',
    value: LIBRARY_STATS.totalCategories,
    icon: LayoutGrid,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    label: 'Lượt bạn đọc',
    value: LIBRARY_STATS.totalMembers + '+',
    icon: Users,
    color: 'text-accent-700',
    bg: 'bg-red-50',
  },
  {
    label: 'Năm hoạt động',
    value: LIBRARY_STATS.yearsOfService,
    icon: CalendarDays,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
];

export const StatsSection: React.FC = () => (
  <section className="bg-white border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y-2 divide-x-0 sm:divide-y-0 sm:divide-x divide-gray-100">
        {STATS.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="flex flex-col sm:flex-row items-center gap-3 px-6 py-6">
            <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
              <Icon size={24} className={color} />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-2xl font-extrabold text-primary-950">{value}</p>
              <p className="text-xs text-gray-500 font-medium">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
