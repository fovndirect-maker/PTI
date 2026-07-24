import React from 'react';
import { ArrowRight, Leaf, Shield, Wallet } from 'lucide-react';

interface IpaLivingSectionProps {
  onOpenConsultation: () => void;
}

export const IpaLivingSection: React.FC<IpaLivingSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="living" className="py-24 bg-gradient-to-b from-[#001B45] to-[#00377B] text-white relative overflow-hidden">
      
      {/* Decorative radial ambient glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Head */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-[#F7A968] uppercase bg-white/10 px-3.5 py-1 rounded-full border border-white/10 inline-block">
            IPA Living
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
            Hệ Sinh Thái Sống Trọn Vẹn
          </h2>
          <p className="text-blue-100/70 text-base sm:text-lg">
            Sự gắn kết giữa Nếp sống xanh, Nếp sống bảo an và Nếp sống tài chính — kiến tạo một hành trình sống an tâm, khỏe mạnh và thịnh vượng.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1: Anvie */}
          <div className="bg-white/5 backdrop-blur-md border border-white/15 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6 border border-emerald-500/30">
              <Leaf className="w-6 h-6" />
            </div>
            <div className="w-3 h-3 rounded-full bg-[#3E8E63] mb-4" />
            <h3 className="font-serif-display text-2xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
              Nếp sống xanh bền vững
            </h3>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-4">
              Anvie
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Trải nghiệm môi trường sống xanh, dinh dưỡng tự nhiên và năng lượng tái tạo — nuôi dưỡng sức khỏe thể chất &amp; tinh thần từ gốc.
            </p>
          </div>

          {/* Card 2: PTI Care */}
          <div className="bg-white/10 backdrop-blur-md border border-amber-500/30 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300 group hover:-translate-y-1 shadow-2xl relative">
            <div className="absolute -top-3 right-6 bg-[#F68632] text-white font-bold text-[10px] uppercase px-3 py-1 rounded-full">
              Trụ cột bảo an
            </div>
            <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-300 flex items-center justify-center mb-6 border border-sky-500/30">
              <Shield className="w-6 h-6" />
            </div>
            <div className="w-3 h-3 rounded-full bg-[#2E86AB] mb-4" />
            <h3 className="font-serif-display text-2xl font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
              Nếp sống bảo an tương hỗ
            </h3>
            <p className="text-xs font-bold uppercase tracking-widest text-[#F7A968] mb-4">
              PTI Care
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Xây dựng tấm lá chắn bảo vệ đa tầng từ sức khỏe, nhà cửa đến phương tiện hành trình — mình vì mọi người, mọi người vì mình.
            </p>
          </div>

          {/* Card 3: VNDGO */}
          <div className="bg-white/5 backdrop-blur-md border border-white/15 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-6 border border-amber-500/30">
              <Wallet className="w-6 h-6" />
            </div>
            <div className="w-3 h-3 rounded-full bg-[#F68632] mb-4" />
            <h3 className="font-serif-display text-2xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
              Nếp sống tài chính toàn diện
            </h3>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-4">
              VNDGO
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Quản lý gia tài, hoạch định tích lũy đầu tư dài hạn và bảo toàn nguồn vốn an toàn vững chắc cho nhiều thế hệ tương lai.
            </p>
          </div>

        </div>

        {/* CTA Bottom Callout */}
        <div className="text-center max-w-2xl mx-auto space-y-6">
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            Bắt đầu hành trình Sống An của bạn. PTI Care là một phần trong hệ sinh thái IPA Living — nơi bạn không chỉ được bảo vệ, mà còn sống khỏe, sống giàu và sống an trọn vẹn mỗi ngày.
          </p>
          <button
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 bg-[#F68632] hover:bg-[#e5721e] text-white font-bold px-8 py-3.5 rounded-full transition-all shadow-xl shadow-orange-500/25 text-sm"
          >
            <span>Khám phá hệ sinh thái IPA Living</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
