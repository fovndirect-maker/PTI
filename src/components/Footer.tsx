import React, { useState } from 'react';
import { Send, CheckCircle2, Shield } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-[#001B45] text-slate-300 pt-16 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Logo & Org Info */}
          <div className="lg:col-span-4 space-y-4">
            <button onClick={() => onNavigateSection('top')} className="cursor-pointer hover:opacity-90 transition-opacity">
              <Logo variant="light" className="h-11" />
            </button>

            <p className="text-sm leading-relaxed text-slate-300">
              Tổng Công ty Cổ phần Bảo hiểm Bưu điện (PTI)<br />
              Trụ sở chính: Số 95 Trần Thái Tông, Cầu Giấy, Hà Nội
            </p>

            <div className="text-xs space-y-1 text-slate-400 font-mono">
              <div>Hotline 24/7: <a href="tel:1900545475" className="text-white hover:text-[#F7A968] font-bold">1900 545475</a></div>
              <div>Email: <a href="mailto:info@pti.com.vn" className="text-white hover:text-[#F7A968]">info@pti.com.vn</a></div>
            </div>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Sản Phẩm
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigateSection('products')} className="hover:text-[#F7A968] transition-colors">
                  PTI Health
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('products')} className="hover:text-[#F7A968] transition-colors">
                  PTISOS Xe Cơ Giới
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('products')} className="hover:text-[#F7A968] transition-colors">
                  PTI Homes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('products')} className="hover:text-[#F7A968] transition-colors">
                  PTISOS Travel
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('products')} className="hover:text-[#F7A968] transition-colors">
                  PTI Commercial
                </button>
              </li>
            </ul>
          </div>

          {/* Utility Lookup Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Hỗ Trợ &amp; Tra Cứu
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigateSection('lookup')} className="hover:text-[#F7A968] transition-colors">
                  Tra cứu Bệnh viện
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('lookup')} className="hover:text-[#F7A968] transition-colors">
                  Tra cứu Gara liên kết
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('lookup')} className="hover:text-[#F7A968] transition-colors">
                  Tra cứu Hợp đồng
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('lookup')} className="hover:text-[#F7A968] transition-colors">
                  Quy trình bồi thường
                </button>
              </li>
            </ul>
          </div>

          {/* IPA Living Ecosystem Menu */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Hệ Sinh Thái IPA Living
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigateSection('philosophy')} className="hover:text-[#F7A968] transition-colors text-left">
                  Nếp sống xanh bền vững - Anvie
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('philosophy')} className="hover:text-[#F7A968] transition-colors text-left">
                  Nếp sống bảo an tương hỗ - PTI Care
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('philosophy')} className="hover:text-[#F7A968] transition-colors text-left">
                  Nếp sống tài chính toàn diện - VNĐGO
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Đăng Ký Nhận Thông Tin Từ PTI
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Tin tức, sản phẩm mới và ưu đãi PTIcare — gửi thẳng đến email của bạn.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex gap-2 pt-1">
                <input
                  type="email"
                  required
                  placeholder="Email của bạn..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-white/10 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#F68632] flex-1"
                />
                <button
                  type="submit"
                  className="bg-[#F68632] hover:bg-[#e5721e] text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-all shrink-0 flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Đăng ký</span>
                </button>
              </form>
            ) : (
              <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Cảm ơn bạn đã đăng ký nhận bản tin PTI Care!</span>
              </div>
            )}
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>© 2026 PTI — Tổng Công ty Cổ phần Bảo hiểm Bưu điện. Bảo lưu mọi quyền.</span>
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs text-white hover:border-[#F68632] hover:text-[#F68632] cursor-pointer transition-colors">
              f
            </span>
            <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs text-white hover:border-[#F68632] hover:text-[#F68632] cursor-pointer transition-colors">
              Z
            </span>
            <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs text-white hover:border-[#F68632] hover:text-[#F68632] cursor-pointer transition-colors">
              ▶
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
