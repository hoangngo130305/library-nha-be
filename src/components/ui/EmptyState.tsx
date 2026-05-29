import React from 'react';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Không tìm thấy kết quả',
  description = 'Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc.',
  icon,
  action,
}) => (
  <div className="flex flex-col items-center justify-center py-16 text-center px-4">
    <div className="mb-4 text-gray-300">
      {icon ?? <SearchX size={56} strokeWidth={1.2} />}
    </div>
    <h3 className="text-lg font-semibold text-gray-700 mb-2">{title}</h3>
    <p className="text-sm text-gray-500 max-w-sm">{description}</p>
    {action && <div className="mt-6">{action}</div>}
  </div>
);
