import React from 'react';
import { Phone, Hospital, MessageSquarePlus } from 'lucide-react';

interface MobileFloatingBarProps {
  onOpenConsultation: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const MobileFloatingBar: React.FC<MobileFloatingBarProps> = ({
  onOpenConsultation,
  onNavigateSection,
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#001B45]/95 backdrop-blur-xl border-t border-white/10 px-3 py-2.5 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 text-center">
        {/* Call Button */}
        <a
          href="tel:1900545475"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all active:scale-95"
        >
          <Phone className="w-5 h-5 text-[#F68632]" />
          <span className="text-[10px] font-bold mt-1 tracking-tight">Call 1900 545475</span>
        </a>

        {/* Hospital Lookup Shortcut */}
        <button
          onClick={() => onNavigateSection('lookup')}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all active:scale-95"
        >
          <Hospital className="w-5 h-5 text-sky-400" />
          <span className="text-[10px] font-bold mt-1 tracking-tight">Tra cứu Y tế</span>
        </button>

        {/* Consultation Button */}
        <button
          onClick={onOpenConsultation}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#F68632] text-slate-950 font-bold transition-all active:scale-95 shadow-md shadow-orange-500/30"
        >
          <MessageSquarePlus className="w-5 h-5 text-slate-950" />
          <span className="text-[10px] font-extrabold mt-1 tracking-tight">Đăng ký tư vấn</span>
        </button>
      </div>
    </div>
  );
};
