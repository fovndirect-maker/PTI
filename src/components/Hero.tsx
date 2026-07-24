import React, { useState } from 'react';
import { Tower3D } from './Tower3D';
import { Shield, HeartHandshake, TrendingUp, Users, ArrowRight, Calculator } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectTierFilter: (tier: 'health' | 'wealth' | 'growth') => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onNavigateSection,
  onSelectTierFilter,
}) => {
  const [activeHoverTier, setActiveHoverTier] = useState<'health' | 'wealth' | 'growth' | null>(null);

  const handleTierClick = (tier: 'health' | 'wealth' | 'growth') => {
    onSelectTierFilter(tier);
    onNavigateSection('pillars');
  };

  return (
    <section id="top" className="relative min-h-screen bg-gradient-to-br from-[#0C4A9C] via-[#00377B] to-[#001B45] pt-28 pb-16 flex items-center overflow-hidden">
      {/* Drifting Glow Ambient Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <span className="absolute w-64 h-64 rounded-full blur-3xl opacity-30 bg-sky-400 animate-drift-left top-[18%]" />
        <span className="absolute w-72 h-72 rounded-full blur-3xl opacity-25 bg-amber-500 animate-drift-right top-[14%]" />
        <span className="absolute w-60 h-60 rounded-full blur-3xl opacity-30 bg-orange-500 animate-drift-left top-[35%]" />
        <span className="absolute w-80 h-80 rounded-full blur-3xl opacity-20 bg-blue-400 animate-drift-right top-[26%]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#F7A968] text-xs font-bold tracking-widest uppercase">
              <Shield className="w-4 h-4 text-[#F68632]" />
              <span>PTI Care · Caring beyond insurance</span>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight">
              Cùng Bảo An Trọn — Giải Pháp <em className="not-italic text-[#F7A968]">Triệu Mái Nhà</em>
            </h1>

            <p className="text-lg sm:text-xl text-blue-100/80 max-w-2xl font-light leading-relaxed mx-auto lg:mx-0">
              Bảo vệ trước – Tích lũy sau – Tương tức là đích. Nền tảng bảo vệ đa tầng cho sức khỏe, tài sản và sự phát triển bền vững của gia đình Việt.
            </p>

            {/* Actions */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => onNavigateSection('calculator')}
                className="bg-[#F68632] hover:bg-[#e5721e] text-slate-950 font-bold px-7 py-3.5 rounded-full transition-all shadow-xl shadow-orange-500/25 flex items-center gap-2 text-base group"
              >
                <Calculator className="w-5 h-5" />
                <span>Tính phí bảo hiểm ngay</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigateSection('products')}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-full border border-white/30 transition-all text-base"
              >
                Xem tất cả sản phẩm
              </button>
            </div>

            {/* Hero Key Stats */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
              <div>
                <strong className="font-serif-display text-2xl sm:text-3xl text-white block">3</strong>
                <span className="text-xs sm:text-sm text-blue-200/70">Tầng bảo an</span>
              </div>
              <div>
                <strong className="font-serif-display text-2xl sm:text-3xl text-white block">4+</strong>
                <span className="text-xs sm:text-sm text-blue-200/70">Giải pháp cốt lõi</span>
              </div>
              <div>
                <strong className="font-serif-display text-2xl sm:text-3xl text-white block">24/7</strong>
                <span className="text-xs sm:text-sm text-blue-200/70">Đồng hành cứu hộ</span>
              </div>
            </div>
          </div>

          {/* Hero 3D Tower Stage Right */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-md h-[460px] sm:h-[540px]">
              
              {/* 3D Canvas */}
              <Tower3D activeTier={activeHoverTier} onSelectTier={handleTierClick} />

              {/* Floating Tier Overlay Interactive Badges */}
              <div className="absolute inset-y-0 right-2 sm:-right-4 flex flex-col justify-between py-12 pointer-events-none">
                
                {/* Growth Tier Badge */}
                <button
                  onClick={() => handleTierClick('growth')}
                  onMouseEnter={() => setActiveHoverTier('growth')}
                  onMouseLeave={() => setActiveHoverTier(null)}
                  className="pointer-events-auto bg-slate-900/80 hover:bg-emerald-900/90 backdrop-blur-md border border-emerald-400/40 p-2.5 sm:p-3 rounded-2xl flex items-center gap-3 text-left transition-all hover:scale-105 shadow-xl group"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-serif-display text-sm font-semibold text-white block group-hover:text-emerald-300">
                      G · Growth
                    </span>
                    <span className="text-[11px] text-slate-300 block">Tương hỗ bảo an</span>
                  </div>
                </button>

                {/* Wealth Tier Badge */}
                <button
                  onClick={() => handleTierClick('wealth')}
                  onMouseEnter={() => setActiveHoverTier('wealth')}
                  onMouseLeave={() => setActiveHoverTier(null)}
                  className="pointer-events-auto bg-slate-900/80 hover:bg-amber-900/90 backdrop-blur-md border border-amber-400/40 p-2.5 sm:p-3 rounded-2xl flex items-center gap-3 text-left transition-all hover:scale-105 shadow-xl group"
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-serif-display text-sm font-semibold text-white block group-hover:text-amber-300">
                      W · Wealth
                    </span>
                    <span className="text-[11px] text-slate-300 block">Tích lũy giá trị</span>
                  </div>
                </button>

                {/* Health Tier Badge */}
                <button
                  onClick={() => handleTierClick('health')}
                  onMouseEnter={() => setActiveHoverTier('health')}
                  onMouseLeave={() => setActiveHoverTier(null)}
                  className="pointer-events-auto bg-slate-900/80 hover:bg-sky-900/90 backdrop-blur-md border border-sky-400/40 p-2.5 sm:p-3 rounded-2xl flex items-center gap-3 text-left transition-all hover:scale-105 shadow-xl group"
                >
                  <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/40">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-serif-display text-sm font-semibold text-white block group-hover:text-sky-300">
                      H · Health
                    </span>
                    <span className="text-[11px] text-slate-300 block">Nền bảo vệ</span>
                  </div>
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Down Cue */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-white/50 tracking-widest uppercase pointer-events-none">
        <span>Cuộn xuống khám phá</span>
        <div className="w-0.5 h-8 bg-white/20 relative overflow-hidden rounded-full">
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-[#F68632] animate-scroll-line" />
        </div>
      </div>
    </section>
  );
};
