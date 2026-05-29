import React from 'react';
import { Clock, BookOpen, Users, AlertCircle, ChevronRight } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CENTER_INFO } from '../utils/constants';

const RULES = [
  'Giữ gìn trật tự, yên tĩnh trong không gian thư viện.',
  'Không mang thức ăn, đồ uống vào khu vực đọc sách.',
  'Xuất trình thẻ học viên hoặc chứng minh thư khi mượn sách.',
  'Bảo quản sách cẩn thận, không được xé, tô vẽ lên sách.',
  'Trả sách đúng hạn (tối đa 14 ngày/lượt mượn).',
  'Sách hư hỏng hoặc mất phải đền bù theo quy định.',
  'Không photo toàn bộ nội dung một cuốn sách theo quy định bản quyền.',
  'Tắt điện thoại hoặc để chế độ im lặng trong thư viện.',
];

const BORROW_STEPS = [
  { step: '01', title: 'Tra cứu sách', desc: 'Tìm kiếm sách cần mượn qua hệ thống tra cứu online hoặc tại thư viện.' },
  { step: '02', title: 'Kiểm tra tình trạng', desc: 'Xác nhận sách còn trong kho và vị trí kệ đặt sách.' },
  { step: '03', title: 'Đến thư viện', desc: 'Mang theo thẻ học viên hoặc CMND/CCCD đến trực tiếp thư viện.' },
  { step: '04', title: 'Làm thủ tục mượn', desc: 'Điền phiếu mượn sách và nhận sách từ cán bộ thư viện.' },
  { step: '05', title: 'Đọc và trả sách', desc: 'Đọc trong hạn 14 ngày và trả sách đúng hạn. Có thể gia hạn 1 lần.' },
];

const AboutPage: React.FC = () => (
  <div className="bg-gray-50 min-h-screen">
    {/* Header */}
    <div className="bg-primary-950 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: 'Giới thiệu thư viện' }]} />
        <h1 className="text-2xl sm:text-3xl font-bold mt-3">Giới thiệu thư viện</h1>
        <p className="text-white/60 text-sm mt-1">
          Trung tâm Bồi dưỡng Chính trị xã Nhà Bè — Phục vụ học viên và cán bộ địa phương
        </p>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* About the center */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <SectionHeader
            accent="Về chúng tôi"
            title="Trung tâm Bồi dưỡng Chính trị xã Nhà Bè"
            subtitle="Trung tâm Bồi dưỡng Chính trị xã Nhà Bè là cơ sở đào tạo, bồi dưỡng lý luận chính trị trực thuộc Đảng ủy xã Nhà Bè, Huyện Nhà Bè, TP. Hồ Chí Minh."
            className="mb-4"
          />
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Được thành lập với sứ mệnh nâng cao trình độ lý luận chính trị cho đội ngũ cán bộ, đảng viên và nhân dân địa phương,
            Trung tâm thường xuyên tổ chức các lớp bồi dưỡng, tập huấn về chủ nghĩa Mác-Lênin, tư tưởng Hồ Chí Minh,
            đường lối chính sách của Đảng và Nhà nước.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Thư viện Trung tâm được xây dựng nhằm hỗ trợ công tác học tập và nghiên cứu, cung cấp tài liệu phong phú
            cho học viên và cán bộ trên địa bàn xã Nhà Bè.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://picsum.photos/seed/about-center/800/500"
            alt="Trung tâm Bồi dưỡng Chính trị xã Nhà Bè"
            className="w-full h-64 sm:h-80 object-cover"
          />
        </div>
      </section>

      {/* Opening hours */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
            <Clock size={20} className="text-primary-800" />
          </div>
          <h2 className="text-lg font-bold text-gray-900">Giờ mở cửa</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { day: 'Thứ Hai — Thứ Sáu', hours: CENTER_INFO.openingHours.weekdays, status: 'open' },
            { day: 'Thứ Bảy', hours: CENTER_INFO.openingHours.saturday, status: 'open' },
            { day: 'Chủ Nhật & Lễ', hours: 'Đóng cửa', status: 'closed' },
          ].map(({ day, hours, status }) => (
            <div
              key={day}
              className={`rounded-xl p-4 border ${status === 'open' ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}
            >
              <p className="text-sm font-semibold text-gray-700 mb-1">{day}</p>
              <p className={`text-base font-bold ${status === 'open' ? 'text-green-700' : 'text-gray-400'}`}>
                {hours}
              </p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-4 flex items-center gap-1">
          <AlertCircle size={12} /> Giờ mở cửa có thể thay đổi vào các dịp lễ tết. Vui lòng liên hệ trước khi đến.
        </p>
      </section>

      {/* Library rules */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center">
            <BookOpen size={20} className="text-accent-700" />
          </div>
          <h2 className="text-lg font-bold text-gray-900">Nội quy thư viện</h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {RULES.map((rule, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
              <ChevronRight size={15} className="text-accent-700 shrink-0 mt-0.5" />
              {rule}
            </li>
          ))}
        </ul>
      </section>

      {/* Borrow process */}
      <section>
        <SectionHeader
          accent="Hướng dẫn"
          title="Quy trình mượn sách"
          subtitle="Đơn giản, miễn phí và thuận tiện cho mọi học viên."
          className="mb-8"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {BORROW_STEPS.map(({ step, title, desc }) => (
            <div key={step} className="bg-white rounded-xl border border-gray-100 shadow-card p-5 text-center">
              <div className="w-10 h-10 rounded-full bg-primary-800 text-white text-sm font-bold flex items-center justify-center mx-auto mb-3">
                {step}
              </div>
              <h3 className="text-sm font-bold text-gray-800 mb-2">{title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Staff */}
      <section className="bg-primary-950 rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex items-center gap-3 mb-6">
          <Users size={22} className="text-accent-400" />
          <h2 className="text-lg font-bold">Liên hệ thư viện</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-white/50 text-xs mb-1">Địa chỉ</p>
            <p className="text-white font-medium">{CENTER_INFO.address}</p>
          </div>
          <div>
            <p className="text-white/50 text-xs mb-1">Điện thoại</p>
            <p className="text-white font-medium">{CENTER_INFO.phone}</p>
          </div>
          <div>
            <p className="text-white/50 text-xs mb-1">Email</p>
            <p className="text-white font-medium">{CENTER_INFO.email}</p>
          </div>
        </div>
      </section>
    </div>
  </div>
);

export default AboutPage;
