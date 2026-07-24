import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, ChevronDown, Shield, Building2 } from 'lucide-react';
import { Logo } from './Logo';

interface HeaderProps {
  onOpenConsultation: (productName?: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation, onNavigateSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAccordion = (key: string) => {
    setActiveAccordion(activeAccordion === key ? null : key);
  };

  const navItemClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header
      id="siteHeader"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#001B45]/90 backdrop-blur-md shadow-lg py-3'
          : 'bg-gradient-to-b from-[#001B45]/70 to-[#001B45]/10 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => navItemClick('top')}
          className="flex items-center gap-2 group text-left focus:outline-none cursor-pointer hover:opacity-90 transition-opacity"
        >
          <Logo variant="light" className="h-10 sm:h-11" />
        </button>

        {/* Desktop Primary Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {/* About Us */}
          <div className="relative group py-2">
            <button className="text-white hover:text-[#F68632] font-semibold text-sm flex items-center gap-1 transition-colors">
              Về chúng tôi <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0 border border-slate-100">
              <button onClick={() => navItemClick('about-pti')} className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm text-[#001B45] hover:bg-slate-100 font-bold flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-[#F68632]" /> Về PTI
              </button>
              <button onClick={() => navItemClick('shareholders')} className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm text-slate-800 hover:bg-slate-100 font-medium flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-[#00377B]" /> Thông tin cổ đông
              </button>
            </div>
          </div>

          {/* Products */}
          <button
            onClick={() => navItemClick('products')}
            className="text-white hover:text-[#F68632] font-semibold text-sm transition-colors py-2 cursor-pointer"
          >
            Sản phẩm
          </button>

          {/* Dịch vụ (Services) */}
          <button
            onClick={() => navItemClick('services')}
            className="text-white hover:text-[#F68632] font-semibold text-sm transition-colors py-2 cursor-pointer"
          >
            Dịch vụ
          </button>

          {/* Tin tức (News) */}
          <button
            onClick={() => navItemClick('news')}
            className="text-white hover:text-[#F68632] font-semibold text-sm transition-colors py-2 cursor-pointer"
          >
            Tin tức
          </button>

          {/* Support / Utility Lookup */}
          <button
            onClick={() => navItemClick('lookup')}
            className="text-white hover:text-[#F68632] font-semibold text-sm transition-colors py-2 cursor-pointer"
          >
            Tra cứu
          </button>
        </nav>

        {/* Mobile Hamburger Button (Hotline & Yêu cầu tư vấn removed from header top right as requested) */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#F68632] focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-[#001B45]/95 backdrop-blur-xl border-b border-white/10 p-5 shadow-2xl max-h-[85vh] overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4 text-white">
            
            {/* Mobile Hotline Badge */}
            <a
              href="tel:1900545475"
              className="flex items-center justify-between p-3.5 bg-gradient-to-r from-[#0C4A9C] to-[#00377B] rounded-xl border border-white/20 font-bold"
            >
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#F68632]" />
                <span>Tổng đài hỗ trợ 24/7:</span>
              </div>
              <span className="text-[#F7A968] text-lg font-mono">1900 545475</span>
            </a>

            {/* Accordion: Về chúng tôi */}
            <div>
              <button
                onClick={() => toggleAccordion('about')}
                className="w-full flex items-center justify-between py-2 text-base font-semibold border-b border-white/10"
              >
                <span>Về chúng tôi</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${activeAccordion === 'about' ? 'rotate-180' : ''}`} />
              </button>
              {activeAccordion === 'about' && (
                <div className="pl-4 py-2 space-y-2 text-sm text-slate-300">
                  <button onClick={() => navItemClick('about-pti')} className="block py-1 text-amber-300 font-bold hover:text-[#F68632] text-left">
                    • Về PTI
                  </button>
                  <button onClick={() => navItemClick('shareholders')} className="block py-1 hover:text-[#F68632] text-left">
                    • Thông tin cổ đông
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Nav Links */}
            <button
              onClick={() => navItemClick('products')}
              className="w-full text-left py-2.5 text-base font-semibold border-b border-white/10 hover:text-[#F68632]"
            >
              Sản phẩm
            </button>

            <button
              onClick={() => navItemClick('services')}
              className="w-full text-left py-2.5 text-base font-semibold border-b border-white/10 hover:text-[#F68632]"
            >
              Dịch vụ
            </button>

            <button
              onClick={() => navItemClick('news')}
              className="w-full text-left py-2.5 text-base font-semibold border-b border-white/10 hover:text-[#F68632]"
            >
              Tin tức
            </button>

            <button
              onClick={() => navItemClick('lookup')}
              className="w-full text-left py-2.5 text-base font-semibold border-b border-white/10 hover:text-[#F68632]"
            >
              Tra cứu
            </button>

            {/* Action buttons inside mobile drawer */}
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full bg-[#F68632] text-slate-950 font-bold py-3 rounded-xl text-center shadow-lg"
              >
                Yêu cầu tư vấn ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
