import type { Category } from '../types/category';

export const CATEGORIES: Category[] = [
  {
    id: 'chinh-tri',
    name: 'Chính trị',
    description: 'Lý luận chính trị, Chủ nghĩa Mác-Lênin, kinh tế chính trị',
    count: 8,
    color: 'bg-blue-100 text-blue-800',
  },
  {
    id: 'lich-su-dang',
    name: 'Lịch sử Đảng',
    description: 'Lịch sử Đảng Cộng sản Việt Nam qua các thời kỳ',
    count: 5,
    color: 'bg-green-100 text-green-800',
  },
  {
    id: 'tu-tuong-hcm',
    name: 'Tư tưởng Hồ Chí Minh',
    description: 'Di sản, tư tưởng và sự nghiệp của Chủ tịch Hồ Chí Minh',
    count: 5,
    color: 'bg-yellow-100 text-yellow-800',
  },
  {
    id: 'van-kien',
    name: 'Văn kiện',
    description: 'Văn kiện Đại hội Đảng, Nghị quyết, Chỉ thị Trung ương',
    count: 4,
    color: 'bg-red-100 text-red-800',
  },
  {
    id: 'ky-nang-cong-tac',
    name: 'Kỹ năng công tác',
    description: 'Kỹ năng lãnh đạo, quản lý, nghiệp vụ công tác Đảng',
    count: 4,
    color: 'bg-purple-100 text-purple-800',
  },
  {
    id: 'phap-luat',
    name: 'Pháp luật',
    description: 'Hiến pháp, luật, pháp lệnh về tổ chức nhà nước và xã hội',
    count: 4,
    color: 'bg-indigo-100 text-indigo-800',
  },
];
