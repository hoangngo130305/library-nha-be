import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useToast } from '../contexts/ToastContext';
import { CENTER_INFO } from '../utils/constants';

const ContactPage: React.FC = () => {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Vui lòng nhập họ tên.';
    if (!form.email.trim()) e.email = 'Vui lòng nhập email.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email không hợp lệ.';
    if (!form.message.trim()) e.message = 'Vui lòng nhập nội dung.';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
    showToast('Gửi liên hệ thành công! Chúng tôi sẽ phản hồi trong 1-2 ngày làm việc.', 'success');
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-primary-950 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Liên hệ' }]} />
          <h1 className="text-2xl sm:text-3xl font-bold mt-3">Liên hệ với thư viện</h1>
          <p className="text-white/60 text-sm mt-1">Chúng tôi luôn sẵn sàng hỗ trợ bạn.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 space-y-5">
              <h2 className="text-base font-bold text-gray-900">Thông tin liên hệ</h2>
              {[
                { icon: <MapPin size={18} className="text-accent-700" />, label: 'Địa chỉ', value: CENTER_INFO.address },
                { icon: <Phone size={18} className="text-accent-700" />, label: 'Điện thoại', value: CENTER_INFO.phone },
                { icon: <Mail size={18} className="text-accent-700" />, label: 'Email', value: CENTER_INFO.email },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">{label}</p>
                    <p className="text-sm text-gray-800 font-semibold">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Opening hours */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className="text-primary-700" />
                <h2 className="text-base font-bold text-gray-900">Giờ làm việc</h2>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Thứ Hai — Thứ Sáu</span>
                  <span className="font-semibold text-gray-800">{CENTER_INFO.openingHours.weekdays}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Thứ Bảy</span>
                  <span className="font-semibold text-gray-800">{CENTER_INFO.openingHours.saturday}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Chủ Nhật</span>
                  <span className="font-semibold text-red-500">Đóng cửa</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form + Map */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map placeholder */}
            <div className="bg-gray-200 rounded-2xl overflow-hidden h-56 relative">
              <img
                src="https://picsum.photos/seed/map-placeholder/1200/400"
                alt="Bản đồ vị trí Trung tâm"
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <div className="bg-white rounded-xl px-5 py-3 shadow-lg">
                  <MapPin size={20} className="text-accent-700 mx-auto mb-1" />
                  <p className="text-sm font-bold text-gray-800">Trung tâm BDCT xã Nhà Bè</p>
                  <p className="text-xs text-gray-500">Xã Nhà Bè, Huyện Nhà Bè, TP.HCM</p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <CheckCircle size={52} className="text-green-500 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Gửi thành công!</h3>
                  <p className="text-sm text-gray-500 max-w-sm">
                    Chúng tôi đã nhận được tin nhắn của bạn và sẽ phản hồi trong 1-2 ngày làm việc.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="mt-6 text-sm font-medium text-primary-800 hover:underline"
                  >
                    Gửi thêm tin nhắn
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-base font-bold text-gray-900 mb-6">Gửi tin nhắn cho chúng tôi</h2>
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Họ và tên *"
                        placeholder="Nguyễn Văn A"
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        error={errors.name}
                      />
                      <Input
                        label="Email *"
                        type="email"
                        placeholder="email@example.com"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        error={errors.email}
                      />
                    </div>
                    <Input
                      label="Tiêu đề"
                      placeholder="Tiêu đề tin nhắn..."
                      value={form.subject}
                      onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                    />
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1">Nội dung *</label>
                      <textarea
                        rows={5}
                        placeholder="Nội dung câu hỏi hoặc yêu cầu..."
                        value={form.message}
                        onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                        className={`w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400
                                   focus:outline-none focus:ring-2 focus:ring-primary-700 focus:border-primary-700
                                   transition-colors resize-none ${errors.message ? 'border-red-400' : ''}`}
                      />
                      {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                    </div>
                    <div className="flex justify-end">
                      <Button type="submit" variant="primary" className="gap-2">
                        <Send size={16} /> Gửi tin nhắn
                      </Button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
