import React, { useState } from 'react';
import { PRODUCTS_DATA } from '../data/insuranceData';
import { InsuranceProduct, ProductCategoryId } from '../types';
import { Shield, Home, Car, Building2, Plane, ArrowRight, Check, Star, X, Info } from 'lucide-react';

interface ProductsSectionProps {
  selectedTierFilter: 'health' | 'wealth' | 'growth' | null;
  onOpenConsultation: (productName?: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  selectedTierFilter,
  onOpenConsultation
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategoryId>('all');
  const [selectedProduct, setSelectedProduct] = useState<InsuranceProduct | null>(null);

  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesTier = !selectedTierFilter || product.tier === selectedTierFilter;
    return matchesCategory && matchesTier;
  });

  const getProductIcon = (iconType: string) => {
    switch (iconType) {
      case 'health':
        return <Shield className="w-8 h-8 text-[#1F6A97]" />;
      case 'homes':
        return <Home className="w-8 h-8 text-[#D96A10]" />;
      case 'car':
        return <Car className="w-8 h-8 text-[#2E7A4F]" />;
      case 'travel':
        return <Plane className="w-8 h-8 text-[#B85A12]" />;
      case 'commercial':
      default:
        return <Building2 className="w-8 h-8 text-[#00377B]" />;
    }
  };

  return (
    <section id="products" className="py-20 bg-[#F5F8FD] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Head */}
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-4">
          <span className="text-xs font-bold tracking-widest text-[#F68632] uppercase">
            Giải pháp dành cho bạn
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#001B45]">
            Bảo vệ đúng điều bạn quan tâm nhất
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Từ sức khỏe đến tài sản — PTI Care đồng hành theo từng nhu cầu &amp; cột mốc quan trọng trong cuộc sống gia đình bạn.
          </p>

          {/* Active Tier Filter Indicator if set from philosophy section */}
          {selectedTierFilter && (
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 px-4 py-1.5 rounded-full text-xs font-semibold">
              <span>Đang lọc theo tầng: <strong>{selectedTierFilter.toUpperCase()}</strong></span>
              <button
                onClick={() => window.location.hash = 'pillars'}
                className="underline hover:text-orange-700 ml-1"
              >
                Đổi tầng
              </button>
            </div>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {[
            { id: 'all', label: 'Tất cả sản phẩm' },
            { id: 'health', label: 'Sức khỏe (Health)' },
            { id: 'sos', label: 'Xe & Cứu hộ (PTISOS)' },
            { id: 'homes', label: 'Nhà tư nhân (Homes)' },
            { id: 'commercial', label: 'Doanh nghiệp (Commercial)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as ProductCategoryId)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeCategory === tab.id
                  ? 'bg-[#00377B] text-white shadow-md scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg shadow-blue-950/5 border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative"
            >
              {product.popular && (
                <div className="absolute -top-3 right-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> Phổ biến nhất
                </div>
              )}

              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                    {product.badge}
                  </span>
                </div>

                {/* Product Icon & Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#EAF1FB] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    {getProductIcon(product.iconType)}
                  </div>
                  <div>
                    <h3 className="font-serif-display text-xl font-bold text-[#001B45] group-hover:text-[#0C4A9C] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#F68632] font-semibold mt-0.5">
                      {product.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Key features bullet points */}
                <ul className="space-y-2 mb-6">
                  {product.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="text-xs font-bold text-[#00377B] hover:text-[#001B45] flex items-center gap-1.5 py-2 px-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <Info className="w-4 h-4" /> Chi tiết gói
                </button>

                <button
                  onClick={() => onOpenConsultation(product.name)}
                  className="bg-[#F68632] hover:bg-[#e5721e] text-slate-950 font-bold text-xs px-4 py-2.5 rounded-full transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <span>Nhận báo giá</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[#EAF1FB] flex items-center justify-center shrink-0">
                {getProductIcon(selectedProduct.iconType)}
              </div>
              <div>
                <span className="text-xs font-bold text-[#F68632] uppercase tracking-wider block">
                  {selectedProduct.badge}
                </span>
                <h3 className="font-serif-display text-2xl font-bold text-[#001B45]">
                  {selectedProduct.name}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {selectedProduct.tagline}
                </p>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {selectedProduct.description}
            </p>

            {/* Comprehensive Features List */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-[#001B45] uppercase tracking-wider mb-3">
                Quyền lợi &amp; Tính năng nổi bật
              </h4>
              <div className="space-y-2">
                {selectedProduct.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Package Comparison Tiers */}
            <div className="mb-8">
              <h4 className="text-sm font-bold text-[#001B45] uppercase tracking-wider mb-3">
                Các gói chương trình lựa chọn
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedProduct.packages.map((pkg, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-slate-900 text-sm">{pkg.name}</span>
                        <span className="text-xs font-bold text-[#2E86AB] bg-white px-2 py-0.5 rounded border border-sky-200">
                          {pkg.coverageLimit}
                        </span>
                      </div>
                      <div className="text-lg font-serif-display font-bold text-[#00377B] mb-2">
                        {pkg.pricePerYear.toLocaleString('vi-VN')} <span className="text-xs font-normal text-slate-500">VNĐ/năm</span>
                      </div>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {pkg.highlights.map((item, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F68632]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action inside Modal */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedProduct(null)}
                className="px-5 py-2.5 rounded-full text-slate-600 hover:bg-slate-100 text-sm font-medium"
              >
                Đóng
              </button>
              <button
                onClick={() => {
                  const pName = selectedProduct.name;
                  setSelectedProduct(null);
                  onOpenConsultation(pName);
                }}
                className="bg-[#F68632] hover:bg-[#e5721e] text-slate-950 font-bold px-6 py-2.5 rounded-full text-sm shadow-md"
              >
                Đăng ký tư vấn gói này
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
