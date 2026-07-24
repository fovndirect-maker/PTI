import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Shield, Phone, Mail, MapPin, Send } from 'lucide-react';
import { ConsultationFormData } from '../types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledProduct?: string;
  estimatedFee?: number;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  prefilledProduct,
  estimatedFee,
}) => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    phone: '',
    email: '',
    province: 'Hà Nội',
    interestedProduct: prefilledProduct || 'PTI Health',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledProduct) {
      setFormData((prev) => ({ ...prev, interestedProduct: prefilledProduct }));
    }
  }, [prefilledProduct]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#EAF1FB] text-[#00377B] flex items-center justify-center shrink-0">
                <Shield className="w-6 h-6 text-[#F68632]" />
              </div>
              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#001B45]">
                  Đăng Ký Tư Vấn PTI Care
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Chuyên viên PTI Care sẽ liên hệ hỗ trợ bạn trong vòng 15 phút.
                </p>
              </div>
            </div>

            {/* Estimated fee notice if available */}
            {estimatedFee && (
              <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900">Gói chọn: {formData.interestedProduct}</span>
                <span className="text-sm font-bold text-[#F68632] font-mono">
                  ~{estimatedFee.toLocaleString('vi-VN')} VNĐ/năm
                </span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Họ và tên người yêu cầu <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Nguyễn Văn An"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#00377B] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Số điện thoại <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0912 345 678"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#00377B] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Email nhận tài liệu
                  </label>
                  <input
                    type="email"
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#00377B] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Sản phẩm quan tâm
                  </label>
                  <select
                    value={formData.interestedProduct}
                    onChange={(e) => setFormData({ ...formData, interestedProduct: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#00377B]"
                  >
                    <option value="PTI Health">PTI Health - Sức khỏe toàn diện</option>
                    <option value="PTISOS Xe Cơ Giới">PTISOS - Bảo hiểm Xe Ô tô / Xe máy</option>
                    <option value="PTI Homes">PTI Homes - Bảo vệ Ngôi nhà</option>
                    <option value="PTISOS Travel">PTISOS Travel - Du lịch Quốc tế/Trong nước</option>
                    <option value="PTI Commercial">PTI Commercial - Doanh nghiệp</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Tỉnh / Thành phố
                  </label>
                  <select
                    value={formData.province}
                    onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#00377B]"
                  >
                    <option value="Hà Nội">Hà Nội</option>
                    <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                    <option value="Đà Nẵng">Đà Nẵng</option>
                    <option value="Hải Phòng">Hải Phòng</option>
                    <option value="Cần Thơ">Cần Thơ</option>
                    <option value="Khác">Tỉnh thành khác</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Ghi chú hoặc câu hỏi bổ sung
                </label>
                <textarea
                  rows={3}
                  placeholder="Ví dụ: Tư vấn quyền lợi nằm viện cho 2 con nhỏ..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#00377B] focus:bg-white resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#F68632] hover:bg-[#e5721e] text-slate-950 font-bold py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Gửi Yêu Cầu Tư Vấn Ngay</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="font-serif-display text-2xl font-bold text-[#001B45]">
              Yêu Cầu Đã Được Gửi Thành Công!
            </h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
              Cảm ơn ông/bà <strong>{formData.fullName}</strong>. Tư vấn viên chuyên trách của PTI Care sẽ gọi lại qua SĐT <strong className="font-mono text-[#00377B]">{formData.phone}</strong> trong ít phút để giải đáp mọi thắc mắc.
            </p>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-500 text-left max-w-sm mx-auto space-y-1">
              <div>Sản phẩm đăng ký: <strong className="text-slate-800">{formData.interestedProduct}</strong></div>
              <div>Khu vực: <strong className="text-slate-800">{formData.province}</strong></div>
            </div>
            <div className="pt-4">
              <button
                onClick={handleResetAndClose}
                className="bg-[#00377B] text-white font-bold px-8 py-3 rounded-full text-sm hover:bg-[#001B45] transition-all"
              >
                Hoàn tất
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
