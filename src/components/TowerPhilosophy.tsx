import React from 'react';
import { Shield, Heart, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';

interface TowerPhilosophyProps {
  selectedTier: 'health' | 'wealth' | 'growth' | null;
  onSelectTier: (tier: 'health' | 'wealth' | 'growth') => void;
  onNavigateProducts: () => void;
}

export const TowerPhilosophy: React.FC<TowerPhilosophyProps> = ({
  selectedTier,
  onSelectTier,
  onNavigateProducts
}) => {
  return (
    <section id="pillars" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-[#F68632] uppercase">
            Triết lý PTI Care
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#001B45]">
            Vì sao lại là Tháp Bảo An?
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Bảo an không đến từ một sản phẩm đơn lẻ, mà được xây dựng theo trật tự như một ngọn tháp: có nền vững mới tích lũy, có tích lũy mới lan tỏa sự chở che.
          </p>
        </div>

        {/* 3 Pillars List */}
        <div className="space-y-8 max-w-5xl mx-auto">

          {/* Pillar 1: Health (Tầng Nền) */}
          <div
            onClick={() => onSelectTier('health')}
            className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 cursor-pointer ${
              selectedTier === 'health'
                ? 'bg-sky-50/80 border-[#2E86AB] shadow-xl ring-2 ring-[#2E86AB]/20 scale-[1.01]'
                : 'bg-slate-50/60 border-slate-200/80 hover:border-sky-300 hover:bg-sky-50/40'
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-3 flex justify-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#2E86AB] to-[#1F6A97] text-white flex items-center justify-center shadow-lg shadow-sky-500/20">
                  <Shield className="w-12 h-12" />
                </div>
              </div>

              <div className="md:col-span-9 space-y-3 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2E86AB]/10 text-[#2E86AB] font-serif-display text-xs font-bold uppercase tracking-wider">
                  TẦNG NỀN · HEALTH
                </div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#001B45]">
                  Tiếp Nối Bảo Vệ — Bảo vệ con người trước, lưới đỡ đầu tiên
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Mọi sự an tâm đều bắt đầu từ một nền vững. Bậc nền chắn trước những rủi ro lớn không thể lường — để biến cố sức khỏe bất ngờ không cuốn trôi tài chính cả gia đình. PTI đặt việc bảo vệ con người lên trước tiên, vì chưa vững nền thì chưa thể tính đến tích lũy hay tăng trưởng.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="text-xs bg-white text-slate-700 px-3 py-1 rounded-md border border-slate-200 font-medium">Bảo lãnh viện phí 24/7</span>
                  <span className="text-xs bg-white text-slate-700 px-3 py-1 rounded-md border border-slate-200 font-medium">Cứu hộ giao thông PTISOS</span>
                  <span className="text-xs bg-white text-slate-700 px-3 py-1 rounded-md border border-slate-200 font-medium">Trợ cấp nằm viện</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pillar 2: Wealth (Tầng Giữa) */}
          <div
            onClick={() => onSelectTier('wealth')}
            className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 cursor-pointer ${
              selectedTier === 'wealth'
                ? 'bg-amber-50/80 border-[#F68632] shadow-xl ring-2 ring-[#F68632]/20 scale-[1.01]'
                : 'bg-slate-50/60 border-slate-200/80 hover:border-amber-300 hover:bg-amber-50/40'
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-3 flex justify-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#F7A968] to-[#D96A10] text-white flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <Heart className="w-12 h-12" />
                </div>
              </div>

              <div className="md:col-span-9 space-y-3 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F68632]/10 text-[#B85A12] font-serif-display text-xs font-bold uppercase tracking-wider">
                  TẦNG GIỮA · WEALTH
                </div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#001B45]">
                  Tích Lũy Giá Trị — Sự an toàn cũng là một gia tài
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Có nền rồi mới tính đến tích lũy. Gắn bó càng lâu, giá trị bảo an càng lớn dần theo năm tháng — sự an toàn cho ngôi nhà và hành trình sống cũng là một gia tài được bồi đắp bền bỉ. PTI đồng hành đúng theo nhu cầu thực của từng giai đoạn sống.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="text-xs bg-white text-slate-700 px-3 py-1 rounded-md border border-slate-200 font-medium">Bảo vệ ngôi nhà PTI Homes</span>
                  <span className="text-xs bg-white text-slate-700 px-3 py-1 rounded-md border border-slate-200 font-medium">Bảo hiểm du lịch quốc tế</span>
                  <span className="text-xs bg-white text-slate-700 px-3 py-1 rounded-md border border-slate-200 font-medium">Tích lũy an tâm dài hạn</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pillar 3: Growth (Đỉnh Tháp) */}
          <div
            onClick={() => onSelectTier('growth')}
            className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 cursor-pointer ${
              selectedTier === 'growth'
                ? 'bg-emerald-50/80 border-[#3E8E63] shadow-xl ring-2 ring-[#3E8E63]/20 scale-[1.01]'
                : 'bg-slate-50/60 border-slate-200/80 hover:border-emerald-300 hover:bg-emerald-50/40'
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-3 flex justify-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#4FAE7A] to-[#2E7A4F] text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <TrendingUp className="w-12 h-12" />
                </div>
              </div>

              <div className="md:col-span-9 space-y-3 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3E8E63]/10 text-[#3E8E63] font-serif-display text-xs font-bold uppercase tracking-wider">
                  ĐỈNH THÁP · GROWTH
                </div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#001B45]">
                  Tương Hỗ Bảo An — Mình vì mọi người, mọi người vì mình
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Đỉnh tháp là lúc người được bảo vệ trở thành người cùng chở che. Tương tác là đích: sự bình an của mình nằm trong sự bình an của cộng đồng. Thành quả của PTI được đo bằng lời hứa được giữ vững lúc khó khăn nhất và sự tương hỗ lẫn nhau.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="text-xs bg-white text-slate-700 px-3 py-1 rounded-md border border-slate-200 font-medium">Bảo hiểm Doanh nghiệp SME</span>
                  <span className="text-xs bg-white text-slate-700 px-3 py-1 rounded-md border border-slate-200 font-medium">Quản trị rủi ro chuỗi cung ứng</span>
                  <span className="text-xs bg-white text-slate-700 px-3 py-1 rounded-md border border-slate-200 font-medium">Cộng đồng IPA Living</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Filtered CTA button */}
        <div className="mt-12 text-center">
          <button
            onClick={onNavigateProducts}
            className="inline-flex items-center gap-2 bg-[#00377B] hover:bg-[#001B45] text-white font-bold px-8 py-3.5 rounded-full transition-all shadow-lg"
          >
            <span>Khám phá sản phẩm theo tầng bảo an</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
