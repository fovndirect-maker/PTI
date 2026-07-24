import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Shield, Heart, Home, Car, Building2, ArrowRight, CheckCircle2, 
  Sparkles, Leaf, DollarSign, ChevronRight, Layers, Users, Zap, Award, Coins
} from 'lucide-react';
import { Tower3D } from '../components/Tower3D';

interface HomePageProps {
  onOpenConsultation: (productName?: string, fee?: number) => void;
  onNavigatePage: (pageId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenConsultation, onNavigatePage }) => {
  // Animated active layer for Banner storytelling (Hero section)
  const [activeStoryTier, setActiveStoryTier] = useState<'health' | 'wealth' | 'growth'>('health');
  
  // Active hovered/touched card index for Section 3 marquee carousel
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);

  // Auto-rotate storytelling layers every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStoryTier((prev) => {
        if (prev === 'health') return 'wealth';
        if (prev === 'wealth') return 'growth';
        return 'health';
      });
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Section 3 Insurance Packages (4 items)
  const packages = [
    {
      id: 'health',
      category: 'Sức Khỏe Gia Đình',
      title: 'PTI Health',
      badgeColor: 'text-sky-600',
      icon: Heart,
      desc: 'Chi phí y tế tại Việt Nam tăng 15–20%/năm và phần lớn người dân chưa có mạng lưới bảo vệ đủ mạnh. PTI tạo PTIHEALTH để thu gọn khoảng cách — bảo lãnh trực tiếp, không ứng tiền.',
      actionLabel: 'Nhận báo giá PTI Health',
      productName: 'PTI Health',
    },
    {
      id: 'homes',
      category: 'Mái Ấm Gia Đình',
      title: 'PTI Homes',
      badgeColor: 'text-emerald-600',
      icon: Home,
      desc: 'Bảo vệ ngôi nhà bạn gầy dựng — kết cấu, tài sản nội thất và trách nhiệm nhà. Yên tâm sống mỗi ngày.',
      actionLabel: 'Nhận báo giá PTI Homes',
      productName: 'PTI Homes',
    },
    {
      id: 'sos',
      category: 'Phương Tiện & Du Lịch',
      title: 'PTI SOS',
      badgeColor: 'text-[#F68632]',
      icon: Car,
      desc: 'Bảo vệ hành trình của bạn — ô tô, xe máy và du lịch trong & ngoài nước. Hỗ trợ 24/7 khi cần.',
      actionLabel: 'Nhận báo giá PTI SOS',
      productName: 'PTI SOS Auto Care',
    },
    {
      id: 'commercial',
      category: 'Doanh Nghiệp & Thương Mại',
      title: 'PTI Commercial',
      badgeColor: 'text-purple-700',
      icon: Building2,
      desc: 'Bảo vệ doanh nghiệp của bạn — tài sản, hàng hóa, công trình và trách nhiệm với bên thứ ba.',
      actionLabel: 'Nhận báo giá Commercial',
      productName: 'PTI Commercial',
    }
  ];

  // Duplicated to 8 cards for infinite seamless marquee
  const marqueePackages = [...packages, ...packages];

  return (
    <div className="space-y-16 lg:space-y-24 bg-white text-slate-900 pb-16">
      
      {/* ========================================================================= */}
      {/* PHẦN 1: BANNER HERO VỚI CHUYỂN ĐỘNG NHẸ NHÀNG KỂ CHUYỆN THÁP BẢO AN      */}
      {/* ========================================================================= */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-gradient-to-br from-[#001B45] via-[#002866] to-[#00377B] text-white">
        
        {/* Background Ambient Glows & Light Orbs Moving to Center */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#F68632]/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl" />
          
          {/* Light Orbs running from both sides to center then fading out */}
          <div className="absolute top-1/3 w-32 h-32 bg-amber-300/35 rounded-full blur-2xl animate-orb-left pointer-events-none" />
          <div className="absolute top-2/3 w-28 h-28 bg-[#F68632]/40 rounded-full blur-2xl animate-orb-left-delayed pointer-events-none" />
          <div className="absolute top-1/4 w-36 h-36 bg-amber-200/35 rounded-full blur-2xl animate-orb-right pointer-events-none" />
          <div className="absolute top-3/4 w-32 h-32 bg-orange-400/40 rounded-full blur-2xl animate-orb-right-delayed pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Main Headline Content */}
            <div className="lg:col-span-7 space-y-6">
              
              <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Cùng Bảo An Trọn Triệu Mái Nhà
              </h1>

              <p className="font-serif-display text-xl sm:text-2xl text-amber-200 font-medium italic border-l-4 border-[#F68632] pl-4 py-1">
                “Bảo vệ trước – Tích lũy sau – Tương hỗ là đích.”
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigatePage('products')}
                  className="bg-[#F68632] hover:bg-[#e5721e] text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/20 transition-all flex items-center gap-3 text-base group cursor-pointer"
                >
                  <span>Khám phá giải pháp phù hợp</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onOpenConsultation('Tư vấn Tháp Bảo An')}
                  className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-4 rounded-2xl border border-white/20 transition-all text-base cursor-pointer"
                >
                  Đăng ký tư vấn ngay
                </button>
              </div>

            </div>

            {/* Interactive 3-Tier Tower (Không khung bên ngoài) */}
            <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px]">
              
              {/* WebGL Canvas */}
              <div className="w-full h-[380px] sm:h-[460px] relative">
                <Tower3D activeTier={activeStoryTier} />

                {/* Floating Tier Labels with Icons standing beside & Connector Lines */}
                {/* Growth Label (Đỉnh tháp - People Icon) */}
                <div
                  onClick={() => setActiveStoryTier('growth')}
                  className={`absolute top-[8%] right-[1%] sm:right-[3%] z-20 cursor-pointer transition-all duration-300 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl backdrop-blur-md border ${
                    activeStoryTier === 'growth'
                      ? 'bg-emerald-950/80 border-emerald-400 text-white shadow-xl shadow-emerald-950/50 scale-105 ring-1 ring-emerald-400'
                      : 'bg-black/45 border-white/20 text-slate-200 hover:bg-black/60'
                  }`}
                >
                  <div className="hidden sm:block absolute top-1/2 -left-10 w-8 h-[2px] bg-emerald-400/70 pointer-events-none" />
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center shrink-0 border border-emerald-400/40">
                    <Users className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block">
                      G - Growth · Đỉnh Tháp
                    </span>
                    <strong className="text-xs font-bold text-white block">
                      Tương Hỗ Bảo An
                    </strong>
                  </div>
                </div>

                {/* Wealth Label (Tầng giữa - Coin Icon) */}
                <div
                  onClick={() => setActiveStoryTier('wealth')}
                  className={`absolute top-[42%] left-[1%] sm:left-[3%] z-20 cursor-pointer transition-all duration-300 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl backdrop-blur-md border ${
                    activeStoryTier === 'wealth'
                      ? 'bg-amber-950/80 border-[#F68632] text-white shadow-xl shadow-amber-950/50 scale-105 ring-1 ring-[#F68632]'
                      : 'bg-black/45 border-white/20 text-slate-200 hover:bg-black/60'
                  }`}
                >
                  <div className="hidden sm:block absolute top-1/2 -right-10 w-8 h-[2px] bg-[#F68632]/70 pointer-events-none" />
                  <div className="w-8 h-8 rounded-xl bg-amber-500/30 text-amber-300 flex items-center justify-center shrink-0 border border-amber-400/40">
                    <Coins className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
                      W - Wealth · Tầng Giữa
                    </span>
                    <strong className="text-xs font-bold text-white block">
                      Tích Lũy Giá Trị
                    </strong>
                  </div>
                </div>

                {/* Health Label (Nền tảng - Heart Icon) */}
                <div
                  onClick={() => setActiveStoryTier('health')}
                  className={`absolute bottom-[8%] right-[1%] sm:right-[3%] z-20 cursor-pointer transition-all duration-300 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl backdrop-blur-md border ${
                    activeStoryTier === 'health'
                      ? 'bg-sky-950/80 border-sky-400 text-white shadow-xl shadow-sky-950/50 scale-105 ring-1 ring-sky-400'
                      : 'bg-black/45 border-white/20 text-slate-200 hover:bg-black/60'
                  }`}
                >
                  <div className="hidden sm:block absolute top-1/2 -left-10 w-8 h-[2px] bg-sky-400/70 pointer-events-none" />
                  <div className="w-8 h-8 rounded-xl bg-sky-500/30 text-sky-300 flex items-center justify-center shrink-0 border border-sky-400/40">
                    <Heart className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300 block">
                      H - Health · Nền Tảng
                    </span>
                    <strong className="text-xs font-bold text-white block">
                      Bảo Vệ Sức Khỏe
                    </strong>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* PHẦN 2: VÌ SAO LẠI LÀ THÁP BẢO AN?                                        */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#00377B] font-bold text-xs uppercase tracking-wider">
            <Shield className="w-4 h-4 text-[#F68632]" />
            <span>Triết Lý Kiên Củng</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#001B45] leading-snug">
            Vì sao lại là tháp bảo an?
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
            Bảo an không đến từ một sản phẩm đơn lẻ, mà được xây dựng theo trật tự như một ngọn tháp: có nền tảng vững mạnh, có tích lũy mới lan tỏa sự che chắn.
          </p>
        </div>

        {/* 3 Trụ Cột Nối Tiếp Lên Nhau (3 Cards Mô Tả Chi Tiết) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Card 1: HEALTH - Nền Tảng Bảo Vệ */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-500/10 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-mono font-bold text-xl border border-emerald-200">
                  HEALTH
                </div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold uppercase">
                  Tầng 1 · Nền tảng
                </span>
              </div>

              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#001B45] leading-tight">
                  Tiếp Nối Bảo Vệ
                </h3>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide mt-1">
                  Bảo vệ người trước – Mạng lưới hỗ trợ đầu tiên
                </p>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Mọi sự an tâm đều bắt đầu từ một nền tảng. Nền tảng trước những rủi ro không thể lường trước – để biến cố bất ngờ không xảy ra trong cả gia đình. PTI đặt việc bảo vệ người lên trước, vì chưa có nền tảng vững chắc nên không thể nói điều gì xa hơn.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#00377B]">
              <span>Bảo vệ Sức Khỏe &amp; Sinh Mạng</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

          {/* Card 2: WEALTH - Tích Lũy Giá Trị */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-28 h-28 bg-amber-500/10 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-[#F68632] flex items-center justify-center font-mono font-bold text-xl border border-amber-200">
                  WEALTH
                </div>
                <span className="px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold uppercase">
                  Tầng 2 · Tích lũy
                </span>
              </div>

              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#001B45] leading-tight">
                  Tích Lũy Giá Trị
                </h3>
                <p className="text-xs font-bold text-[#F68632] uppercase tracking-wide mt-1">
                  Sự an toàn cũng là một gia tài
                </p>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Có nền rồi mới tính đến tích lũy. Gắn bó càng lâu, giá trị càng lớn theo năm tháng – sự an toàn cũng là một gia tài được bồi đắp bền bỉ. PTI đồng hành đúng theo nhu cầu thực tế từng giai đoạn sống, không chạy theo số lượng.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#00377B]">
              <span>Bảo vệ Ô TÔ, Nhà Cửa, Tài Sản</span>
              <CheckCircle2 className="w-4 h-4 text-[#F68632]" />
            </div>
          </div>

          {/* Card 3: TĂNG TRƯỞNG - Tương Hỗ Bảo An */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-28 h-28 bg-sky-500/10 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center font-mono font-bold text-xl border border-sky-200">
                  GROWTH
                </div>
                <span className="px-3 py-1 bg-sky-100 text-sky-900 rounded-full text-xs font-bold uppercase">
                  Tầng 3 · Đỉnh Tháp
                </span>
              </div>

              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#001B45] leading-tight">
                  Tương Hỗ Bảo An
                </h3>
                <p className="text-xs font-bold text-sky-700 uppercase tracking-wide mt-1">
                  Mình vì mọi người – mọi người vì mình
                </p>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Đỉnh tháp là lúc người được bảo vệ trở thành người cùng che chở. Tương hỗ là đích: sự bình an của mình nằm trong sự bình an của mọi người. Với PTI, thành quả đo bằng lời hứa được giữ lúc khó khăn và sự tương trợ của cộng đồng – không phải con số.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#00377B]">
              <span>Cộng Đồng Tương Trợ &amp; Di Sản</span>
              <CheckCircle2 className="w-4 h-4 text-sky-600" />
            </div>
          </div>

        </div>

      </section>


      {/* ========================================================================= */}
      {/* PHẦN 3: BẢO VỆ ĐÚNG ĐIỀU BẠN QUAN TÂM NHẤT (8 GÓI MARQUEE MARQUEE CAROUSEL) */}
      {/* ========================================================================= */}
      <section className="bg-slate-50 py-16 sm:py-20 border-y border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#F68632] uppercase tracking-widest block">
              Danh mục bảo an toàn diện
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#001B45]">
              Bảo vệ đúng điều bạn quan tâm nhất
            </h2>
            <p className="text-slate-600 text-base">
              Từ sức khỏe đến tài sản — PTIcare đồng hành theo từng giai đoạn cuộc sống của bạn.
            </p>
          </div>

        </div>

        {/* Marquee Strip (8 Arched Top Cards, Continuous Infinite Scroll) */}
        <div className="relative w-full py-4 overflow-hidden">
          
          {/* Side Fade Gradients */}
          <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-slate-50 to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-slate-50 to-transparent z-20 pointer-events-none" />

          {/* Infinite Scroll Container */}
          <div 
            className={`animate-marquee flex gap-6 sm:gap-8 px-4 ${hoveredCardIndex !== null ? 'paused' : ''}`}
            style={{ animationPlayState: hoveredCardIndex !== null ? 'paused' : 'running' }}
          >
            {marqueePackages.map((pkg, idx) => {
              const IconComp = pkg.icon;
              const isHovered = hoveredCardIndex === idx;
              const isAnyHovered = hoveredCardIndex !== null;

              return (
                <div
                  key={`${pkg.id}-${idx}`}
                  onMouseEnter={() => setHoveredCardIndex(idx)}
                  onMouseLeave={() => setHoveredCardIndex(null)}
                  onTouchStart={() => setHoveredCardIndex(idx)}
                  onTouchEnd={() => setHoveredCardIndex(null)}
                  className={`w-[290px] sm:w-[320px] rounded-t-[50px] sm:rounded-t-[60px] rounded-b-3xl bg-white border border-slate-200/90 shadow-md p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative shrink-0 cursor-pointer ${
                    isHovered
                      ? 'scale-105 shadow-2xl ring-2 ring-[#F68632] z-30 opacity-100 bg-gradient-to-b from-amber-50/50 via-white to-white'
                      : isAnyHovered
                      ? 'opacity-40 blur-[1px] scale-95'
                      : 'opacity-100 hover:shadow-xl'
                  }`}
                >
                  {/* Arched Top Accent Strip */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-1.5 bg-[#F68632] rounded-b-full" />

                  <div className="space-y-4 pt-3">
                    {/* Arched Dome Icon Holder */}
                    <div className="w-16 h-16 rounded-t-full rounded-b-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#F68632] shadow-sm">
                      <IconComp className="w-8 h-8" />
                    </div>

                    <div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${pkg.badgeColor}`}>
                        {pkg.category}
                      </span>
                      <h3 className="font-serif-display text-2xl font-bold text-[#001B45] group-hover:text-[#F68632] transition-colors">
                        {pkg.title}
                      </h3>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed font-medium line-clamp-4">
                      {pkg.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenConsultation(pkg.productName);
                      }}
                      className="w-full bg-[#001B45] hover:bg-[#F68632] hover:text-white text-white font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <span>{pkg.actionLabel}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigatePage('products');
                      }}
                      className="w-full text-center text-xs font-bold text-slate-500 hover:text-[#00377B] transition-colors py-1"
                    >
                      Xem chi tiết quyền lợi
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* PHẦN 4: IPA LIVING · HỆ SINH THÁI SỐNG TRỌN VẸN                       */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative overflow-hidden">
        
        {/* Soft Background Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-amber-100/30 blur-3xl rounded-full pointer-events-none -z-10" />

        <div className="space-y-12">
          
          {/* Header with Scroll Fade & Slide Motion */}
          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-[#F68632] font-bold text-xs uppercase tracking-widest border border-amber-200/80 shadow-sm">
              <Sparkles className="w-4 h-4 text-[#F68632] animate-pulse" />
              <span>Hệ sinh thái đồng hành</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#001B45] leading-tight">
              IPA LIVING · HỆ SINH THÁI SỐNG TRỌN VẸN
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
              Bắt đầu hành trình Sống trọn vẹn của bạn, PTIcare là một phần trong hệ sinh thái IPA Living — nơi bạn không chỉ được bảo vệ, mà còn sống khỏe, sống an và sống trọn vẹn mỗi ngày.
            </p>
          </motion.div>

          {/* 3 Ecosystem Cards with Staggered Scroll Motion */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Card 1: Anvie */}
            <motion.div
              initial={{ opacity: 0, y: 45, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-2xl transition-all duration-300 space-y-5 group flex flex-col justify-between cursor-pointer"
              onClick={() => onNavigatePage('philosophy')}
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-sm group-hover:scale-110">
                  <Leaf className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider block mb-1">Anvie Life</span>
                  <h3 className="font-serif-display text-2xl font-bold text-[#001B45] group-hover:text-emerald-700 transition-colors">
                    Nếp sống xanh bền vững
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  Chăm sóc sức khỏe tự nhiên, dinh dưỡng lành mạnh và lối sống hài hòa cùng thiên nhiên cho mỗi thành viên gia đình.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">
                <span>Tìm hiểu về Anvie Life</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>

            {/* Card 2: PTI Care (Featured Hero Card) */}
            <motion.div
              initial={{ opacity: 0, y: 55, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10, transition: { duration: 0.25 } }}
              className="bg-gradient-to-b from-amber-50/90 via-white to-white rounded-3xl p-8 border-2 border-[#F68632]/50 shadow-lg hover:shadow-2xl hover:border-[#F68632] transition-all duration-300 space-y-5 group relative flex flex-col justify-between cursor-pointer ring-1 ring-[#F68632]/20"
              onClick={() => onNavigatePage('products')}
            >
              <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-[#F68632] to-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>Trọng tâm bảo an</span>
              </div>
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-100 text-[#F68632] flex items-center justify-center border border-amber-200 group-hover:bg-[#F68632] group-hover:text-white transition-all duration-300 shadow-sm group-hover:scale-110">
                  <Shield className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#F68632] uppercase tracking-wider block mb-1">PTI Care</span>
                  <h3 className="font-serif-display text-2xl font-bold text-[#001B45] group-hover:text-[#F68632] transition-colors">
                    Nếp sống bảo an tương hỗ
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  Cộng đồng tương hỗ bảo vệ tài sản, sức khỏe và sự an tâm trước mọi biến cố bất ngờ trong cuộc sống.
                </p>
              </div>
              <div className="pt-3 border-t border-amber-100 flex items-center justify-between text-xs font-bold text-[#F68632] group-hover:translate-x-1 transition-transform">
                <span>Giải pháp bảo an PTIcare</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>

            {/* Card 3: VNĐGO */}
            <motion.div
              initial={{ opacity: 0, y: 45, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-2xl transition-all duration-300 space-y-5 group flex flex-col justify-between cursor-pointer"
              onClick={() => onNavigatePage('philosophy')}
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-sky-50 text-[#00377B] flex items-center justify-center border border-sky-100 group-hover:bg-[#00377B] group-hover:text-white transition-all duration-300 shadow-sm group-hover:scale-110">
                  <DollarSign className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-sky-600 uppercase tracking-wider block mb-1">VNĐGO Wealth</span>
                  <h3 className="font-serif-display text-2xl font-bold text-[#001B45] group-hover:text-[#00377B] transition-colors">
                    Nếp sống tài chính toàn diện
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  Giải pháp quản trị gia sản, tích lũy đầu tư an toàn và hoạch định tự do tài chính dài hạn.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-sky-600 group-hover:translate-x-1 transition-transform">
                <span>Khám phá VNĐGO Wealth</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>

          </div>

          {/* CTA Button with Smooth Reveal Motion */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="text-center pt-4"
          >
            <button
              onClick={() => onNavigatePage('philosophy')}
              className="bg-[#F68632] hover:bg-[#e5721e] text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 transition-all inline-flex items-center gap-2.5 text-base cursor-pointer group hover:scale-105"
            >
              <span>Khám phá hệ sinh thái IPA LIVING</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </motion.div>

        </div>
      </section>

    </div>
  );
};
