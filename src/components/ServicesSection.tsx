import React, { useState } from 'react';
import { Shield, Heart, Truck, RefreshCw, Sparkles, ChevronRight, CheckCircle2, ArrowRight, UserCheck, Stethoscope, PhoneCall, AlertTriangle, Building2, ShieldCheck, HeartHandshake } from 'lucide-react';

interface ServicesSectionProps {
  onOpenConsultation: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenConsultation }) => {
  const [activeTab, setActiveTab] = useState<string>('journey');

  const servicesList = [
    {
      id: 'journey',
      anchorId: 'services-journey',
      title: 'Hành trình nhu cầu của bạn',
      shortTitle: 'Hành trình nhu cầu',
      subtitle: 'Dịch vụ được thiết kế theo hành trình nhu cầu của bạn',
      icon: ShieldCheck,
      color: 'from-amber-500 to-[#F68632]',
      accentColor: '#F68632',
      badge: 'Cá nhân hóa trọn đời',
      description: 'Mỗi giai đoạn cuộc sống từ học tập, lập nghiệp, xây dựng mái ấm đến phụng dưỡng cha mẹ đều cần một chiến lược bảo vệ tài chính và sức khỏe được đo đóng riêng.',
      highlights: [
        'Đo lường & phân tích rủi ro theo từng độ tuổi và quy mô gia đình',
        'Tùy chỉnh linh hoạt hạn mức bảo vệ và quyền lợi bổ sung',
        'Cố vấn tài chính & bảo an 1:1 đồng hành trong suốt hợp đồng',
        'Cơ chế tích lũy & chuyển giao an tâm giữa các thế hệ'
      ],
      journeySteps: [
        { phase: 'Khởi đầu độc lập', focus: 'Bảo vệ sức khỏe cá nhân, tai nạn & di chuyển', age: '18 - 28 tuổi' },
        { phase: 'An gia lập nghiệp', focus: 'Bảo vệ mái ấm, xe cơ giới, sức khỏe thai sản & con nhỏ', age: '28 - 42 tuổi' },
        { phase: 'Tích lũy bứt phá', focus: 'An toàn tài sản doanh nghiệp, bất động sản & đầu tư', age: '42 - 55 tuổi' },
        { phase: 'Thảnh thơi di sản', focus: 'Chăm sóc sức khỏe VIP, quản trị gia sản & chuyển giao', age: '55+ tuổi' },
      ]
    },
    {
      id: 'health',
      anchorId: 'services-health',
      title: 'Hỗ trợ sức khoẻ & điều trị',
      shortTitle: 'Sức khỏe & Điều trị',
      subtitle: 'Tối ưu trải nghiệm y tế không lo viện phí',
      icon: Heart,
      color: 'from-sky-500 to-blue-600',
      accentColor: '#2E86AB',
      badge: 'Bảo lãnh trực tiếp 24/7',
      description: 'Mạng lưới liên kết 300+ Bệnh viện & Phòng khám uy tín hàng đầu toàn quốc. Đội ngũ bác sĩ tư vấn & hỗ trợ nhập viện khẩn cấp không cần ứng tiền trước.',
      highlights: [
        'Bảo lãnh viện phí trực tiếp Nội trú & Ngoại trú qua QR Code app',
        'Hotline y tế khẩn cấp hướng dẫn thủ tục nhập viện 24/7',
        'Miễn đặt cọc tại các bệnh viện tư nhân & quốc tế lớn',
        'Tư vấn y khoa độc lập (Second Medical Opinion) từ chuyên gia'
      ],
      features: [
        { icon: Stethoscope, name: 'Bảo lãnh y tế Direct', desc: 'Xác nhận bảo lãnh trong vòng 30 phút tại viện' },
        { icon: UserCheck, name: 'Tư vấn y tế 24/7', desc: 'Bác sĩ tư vấn triệu chứng và hướng dẫn chuyển viện' },
        { icon: HeartHandshake, name: 'Chăm sóc hậu phẫu', desc: 'Hỗ trợ vận chuyển & điều dưỡng tại gia' }
      ]
    },
    {
      id: 'rescue',
      anchorId: 'services-rescue',
      title: 'Hỗ trợ khẩn cấp & cứu hộ',
      shortTitle: 'Khẩn cấp & Cứu hộ',
      subtitle: 'Đội cứu hộ PTISOS sẵn sàng mọi lúc mọi nơi',
      icon: Truck,
      color: 'from-[#F68632] to-amber-600',
      accentColor: '#F68632',
      badge: 'Phản ứng nhanh 24/7',
      description: 'Đội xe cứu hộ chuyên nghiệp trực thuộc mạng lưới PTISOS phủ khắp 63 tỉnh thành. Sẵn sàng can thiệp ứng cứu sự cố giao thông, thiên tai & nhà ở.',
      highlights: [
        'Cứu hộ giao thông cẩu kéo ô tô miễn phí đến gara liên kết',
        'Hỗ trợ tại chỗ: kích bình ắc quy, thay lốp dự phòng, tiếp nhiên liệu',
        'Ứng cứu sự cố nhà ở khẩn cấp (chập điện, rò rỉ nước, hỏng khóa)',
        'Đội cứu trợ sự cố thiên tai & bão lụt tại địa phương'
      ],
      features: [
        { icon: PhoneCall, name: 'Hotline PTISOS 1900 545475', desc: 'Tiếp nhận cuộc gọi phản ứng trong 60 giây' },
        { icon: AlertTriangle, name: 'Cứu hộ cẩu kéo 24/7', desc: 'Mạng lưới 500+ xe cứu hộ chuyên dụng toàn quốc' }
      ]
    },
    {
      id: 'recovery',
      anchorId: 'services-recovery',
      title: 'Hỗ trợ tổn thất & khôi phục tài sản',
      shortTitle: 'Tổn thất & Khôi phục',
      subtitle: 'Đánh giá minh bạch & Tốc độ bồi thường kỷ lục',
      icon: RefreshCw,
      color: 'from-emerald-500 to-teal-700',
      accentColor: '#3E8E63',
      badge: 'Thủ tục siêu tốc 24h',
      description: 'Hệ thống giám định số hóa cho phép chụp ảnh hiện trường và duyệt hồ sơ bồi thường trực tuyến. Khôi phục nguyên trạng tài sản nhanh nhất.',
      highlights: [
        'Giám định viên có mặt tại hiện trường trong 30-45 phút',
        'Duyệt bồi thường tự động cho các tổn thất nhỏ dưới 10 triệu VNĐ',
        'Mạng lưới Gara & Đơn vị sửa chữa đối tác cam kết phụ tùng chính hãng',
        'Chi trả bồi thường trực tiếp qua chuyển khoản ngân hàng cấp tốc'
      ],
      features: [
        { icon: Building2, name: 'Gara & Sửa chữa chính hãng', desc: 'Khôi phục tài sản chuẩn quy trình nhà sản xuất' },
        { icon: ShieldCheck, name: 'E-Claim 15 phút', desc: 'Gửi ảnh tổn thất qua ứng dụng nhận kết quả tức thì' }
      ]
    },
    {
      id: 'prevention',
      anchorId: 'services-prevention',
      title: 'Phòng ngừa chủ động & Đặc quyền Sống An',
      shortTitle: 'Phòng ngừa & Sống An',
      subtitle: 'Giải pháp phòng hộ chủ động nâng tầm chất lượng sống',
      icon: Sparkles,
      color: 'from-purple-500 to-indigo-700',
      accentColor: '#6B46C1',
      badge: 'Hệ sinh thái IPA Living',
      description: 'Chủ động quản trị rủi ro từ sớm qua các chương trình tầm soát sức khỏe, kiểm tra an toàn PCCC, an toàn nhà ở và đặc quyền chăm sóc sống an lành.',
      highlights: [
        'Tặng voucher tầm soát sức khỏe & xét nghiệm vi chất định kỳ',
        'Khảo sát & tư vấn an toàn PCCC nhà ở, văn phòng miễn phí',
        'Tham gia hội thảo sức khỏe & quản trị tài chính gia đình cùng chuyên gia',
        'Tích điểm ưu đãi Sống An trao đổi quà tặng dịch vụ nghỉ dưỡng, spa'
      ],
      features: [
        { icon: Sparkles, name: 'Tầm soát chuyên sâu', desc: 'Gói kiểm tra tầm soát ung thư & tim mạch định kỳ' },
        { icon: Shield, name: 'An toàn PCCC & Công trình', desc: 'Chuyên gia khảo sát và trang bị thiết bị cảnh báo' }
      ]
    }
  ];

  const currentService = servicesList.find(s => s.id === activeTab) || servicesList[0];

  return (
    <section id="services" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F68632]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00377B]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F68632]/10 text-[#F68632] font-semibold text-xs tracking-wider uppercase mb-3">
            <Shield className="w-4 h-4" />
            <span>Dịch vụ PTI Care</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#001B45] leading-tight">
            Dịch vụ được thiết kế theo <span className="text-[#F68632]">hành trình nhu cầu</span> của bạn
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Hơn cả một hợp đồng bảo hiểm — PTI Care mang đến giải pháp dịch vụ toàn diện, đồng hành bảo vệ sức khỏe, tài sản và sự an tâm tuyệt đối trên mọi chặng đường.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {servicesList.map((service) => {
            const Icon = service.icon;
            const isActive = activeTab === service.id;
            return (
              <button
                key={service.id}
                id={service.anchorId}
                onClick={() => setActiveTab(service.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#001B45] text-white shadow-lg shadow-blue-900/20 scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#F68632]' : 'text-slate-500'}`} />
                <span>{service.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Service Active Detail Showcase */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-300">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F68632]/10 text-[#F68632]">
                {currentService.badge}
              </span>
              <span className="text-xs text-slate-400 font-medium">PTI Care Executive Service</span>
            </div>

            <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#001B45] leading-snug">
              {currentService.title}
            </h3>

            <p className="text-slate-600 text-base leading-relaxed">
              {currentService.description}
            </p>

            {/* Feature Bullet Points */}
            <div className="space-y-3 pt-2">
              <strong className="text-xs uppercase tracking-wider text-slate-400 font-bold block">
                Điểm nổi bật dịch vụ:
              </strong>
              {currentService.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#F68632] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800 leading-snug">{item}</span>
                </div>
              ))}
            </div>

            {/* Journey steps if applicable */}
            {currentService.journeySteps && (
              <div className="pt-4 border-t border-slate-100">
                <strong className="text-xs uppercase tracking-wider text-slate-400 font-bold block mb-3">
                  Lộ trình đồng hành trọn đời:
                </strong>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentService.journeySteps.map((step, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-xs text-[#001B45]">{step.phase}</span>
                        <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full font-semibold">{step.age}</span>
                      </div>
                      <p className="text-xs text-slate-600">{step.focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenConsultation(currentService.title)}
                className="bg-[#F68632] hover:bg-[#e5721e] text-slate-950 font-bold px-6 py-3 rounded-full transition-all shadow-md shadow-orange-500/20 flex items-center gap-2 text-sm"
              >
                <span>Đăng ký nhận tư vấn dịch vụ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Visual Box */}
          <div className="lg:col-span-5">
            <div className={`p-8 rounded-2xl bg-gradient-to-br ${currentService.color} text-white space-y-6 relative overflow-hidden shadow-2xl`}>
              <div className="absolute top-0 right-0 translate-x-8 -translate-y-8 w-40 h-40 bg-white/10 rounded-full blur-xl" />
              
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                <currentService.icon className="w-8 h-8 text-white" />
              </div>

              <div>
                <span className="text-xs font-semibold text-white/80 uppercase tracking-widest block">Gói hỗ trợ đặc quyền</span>
                <h4 className="font-serif-display text-xl font-bold mt-1 leading-snug">
                  {currentService.subtitle}
                </h4>
              </div>

              {currentService.features && (
                <div className="space-y-3 pt-2">
                  {currentService.features.map((feat, fIdx) => {
                    const FeatIcon = feat.icon;
                    return (
                      <div key={fIdx} className="p-3 bg-white/15 backdrop-blur-sm rounded-xl border border-white/20 flex items-center gap-3">
                        <FeatIcon className="w-5 h-5 text-amber-200 shrink-0" />
                        <div>
                          <strong className="block text-xs font-bold text-white">{feat.name}</strong>
                          <span className="text-[11px] text-white/80">{feat.desc}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="p-4 bg-black/20 rounded-xl border border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-amber-300 animate-pulse" />
                  <span>Tổng đài Dịch vụ PTI Care:</span>
                </div>
                <strong className="font-mono text-sm text-amber-300">1900 545475</strong>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
