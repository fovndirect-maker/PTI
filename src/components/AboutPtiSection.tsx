import React, { useState } from 'react';
import { 
  Target, Eye, Award, Layers, Users, Sparkles, UserCheck, ShieldCheck, 
  TrendingUp, FileText, ChevronRight, CheckCircle2, HeartHandshake, 
  Building2, BarChart3, PieChart, ArrowUpRight, X, ExternalLink, Shield
} from 'lucide-react';

interface Executive {
  name: string;
  title: string;
  bio: string;
  quote?: string;
  image: string;
}

interface NewsHighlight {
  category: string;
  categoryTag: string;
  title: string;
  date: string;
  image: string;
  snippet: string;
}

export const AboutPtiSection: React.FC = () => {
  const [showFinancialModal, setShowFinancialModal] = useState(false);
  const [activeNewsModal, setActiveNewsModal] = useState<NewsHighlight | null>(null);

  // Core values list
  const coreValues = [
    {
      title: 'TÍCH HỢP',
      subtitle: 'Bảo vệ không đứng một mình — nhìn toàn bộ bức tranh cuộc sống của bạn',
      icon: Layers,
      color: 'bg-blue-50 text-[#00377B] border-blue-200',
      badge: '01'
    },
    {
      title: 'ĐỒNG HÀNH',
      subtitle: 'Chúng tôi đi cùng bạn — trước, trong và sau rủi ro',
      icon: HeartHandshake,
      color: 'bg-amber-50 text-[#F68632] border-amber-200',
      badge: '02'
    },
    {
      title: 'DẪN DẮT',
      subtitle: 'Bảo vệ cao nhất là khi bạn tự bảo vệ được mình',
      icon: Target,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      badge: '03'
    },
    {
      title: 'CÁ NHÂN HÓA',
      subtitle: 'Thích nghi với cuộc sống của bạn',
      icon: UserCheck,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
      badge: '04'
    },
    {
      title: 'MINH BẠCH',
      subtitle: 'Không điều khoản ẩn, không lợi ích ngầm - Chỉ có sự thật',
      icon: ShieldCheck,
      color: 'bg-slate-100 text-slate-800 border-slate-300',
      badge: '05'
    }
  ];

  // Leadership Team
  const executives: Executive[] = [
    {
      name: 'Ông Nguyễn Kim Phượng',
      title: 'Tổng giám đốc',
      bio: 'Hơn 20 năm kinh nghiệm quản trị chiến lược trong lĩnh vực tài chính - bảo hiểm phi nhân thọ. Chịu trách nhiệm hoạch định chiến lược phát triển tổng thể, định hướng tái cấu trúc thương hiệu PTI Care và tiên phong thúc đẩy chuyển đổi số hệ thống bồi thường.',
      quote: 'Bảo hiểm không phải là bán một lời hứa khi rủi ro tới, mà là trao đi giải pháp bảo an chủ động để mỗi gia đình yên tâm tận hưởng hiện tại.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Bà Phạm Thị Minh Hương',
      title: 'Phó Tổng Giám đốc',
      bio: 'Hơn 18 năm điều hành hoạt động kinh doanh và phát triển hệ sinh thái đối tác y tế - gara. Phụ trách khối Phát triển Sản phẩm và Khối Chăm sóc Khách hàng toàn quốc.',
      quote: 'Mọi sản phẩm của PTI Care phải xoay quanh hành trình cuộc sống thực tế của từng khách hàng — đơn giản, linh hoạt và trọn vẹn.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Ông Trần Hoài Nam',
      title: 'Phó Tổng Giám đốc',
      bio: 'Chuyên gia cao cấp về Quản trị Rủi ro và Bồi thường tài sản - xe cơ giới. Phụ trách chỉ đạo trực tiếp mạng lưới cứu hộ PTISOS 24/7 và hệ thống giám định E-Claim.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Bà Lê Thanh Hằng',
      title: 'Phó Tổng giám đốc',
      bio: 'Phụ trách Khối Tài chính - Công nghệ thông tin và Quan hệ Cổ đông. Dẫn dắt các chiến lược tăng trưởng bền vững và tối ưu hóa hiệu quả tài chính doanh nghiệp.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600'
    }
  ];

  // Awards & Social Responsibility
  const awards = [
    {
      title: 'Top 10 Công ty Bảo hiểm Uy tín',
      year: '2026',
      org: 'Vietnam Report & Báo VietnamNet',
      desc: 'Năm thứ 8 liên tiếp nằm trong Top đầu bảo hiểm phi nhân thọ uy tín nhất.'
    },
    {
      title: 'Thương hiệu Quốc gia Việt Nam',
      year: '2025 - 2026',
      org: 'Bộ Công Thương Việt Nam',
      desc: 'Ghi nhận chất lượng dịch vụ và uy tín thương hiệu phụng sự cộng đồng.'
    },
    {
      title: 'Doanh nghiệp vì Cộng đồng (CSR)',
      year: '2026',
      org: 'Hội Chữ thập đỏ Việt Nam',
      desc: 'Trao tặng hơn 10.000 hợp đồng bảo hiểm an sinh cho hộ gia đình khó khăn.'
    },
    {
      title: 'Dịch vụ Số hóa E-Claim Xuất sắc',
      year: '2026',
      org: 'Hiệp hội Bảo hiểm Việt Nam',
      desc: 'Tiên phong duyệt bồi thường trực tuyến siêu tốc dưới 15 phút qua QR Code.'
    },
    {
      title: 'Top 500 Doanh nghiệp lớn (VNR500)',
      year: '2026',
      org: 'Bảng xếp hạng VNR500',
      desc: 'Năng lực tài chính vững mạnh và doanh thu bảo hiểm thuộc Top dẫn dắt thị trường.'
    }
  ];

  // News Highlights across categories
  const newsHighlights: NewsHighlight[] = [
    {
      category: 'SẢN PHẨM',
      categoryTag: 'Sản phẩm mới',
      title: 'PTI Care ra mắt dòng sản phẩm Bảo hiểm Sức khỏe Tích hợp QR Bảo lãnh trực tiếp 24/7',
      date: '01/07/2026',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
      snippet: 'Dòng sản phẩm thế hệ mới kết hợp thẻ y tế số, bảo lãnh viện phí không ứng tiền tại 300+ bệnh viện quốc tế và tặng thêm gói tư vấn y khoa 1:1.'
    },
    {
      category: 'CỘNG ĐỒNG',
      categoryTag: 'Trách nhiệm xã hội',
      title: 'PTI Care triển khai chiến dịch "Sống An 2026" - Khám sức khỏe & trao quà cho 1.000 hộ dân',
      date: '24/06/2026',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=600',
      snippet: 'Nằm trong triết lý bảo an tương hỗ, PTI Care hợp tác cùng đội ngũ y bác sĩ tình nguyện mang y tế dự phòng đến vùng sâu vùng xa.'
    },
    {
      category: 'THỊ TRƯỜNG',
      categoryTag: 'Báo cáo thị trường',
      title: 'Báo cáo xu hướng bảo hiểm phi nhân thọ 6 tháng đầu năm 2026: Đột phá từ bảo an cá nhân hóa',
      date: '15/06/2026',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
      snippet: 'Thị trường chứng kiến sự dịch chuyển mạnh mẽ từ mua bảo hiểm đơn thuần sang trải nghiệm dịch vụ chăm sóc & cứu hộ trọn gói.'
    },
    {
      category: 'CỔ ĐỒNG',
      categoryTag: 'Thông tin Cổ đông',
      title: 'PTI công bố Báo cáo Tài chính Kiểm toán quý II/2026 và Nghị quyết ĐHĐCĐ thường niên',
      date: '02/06/2026',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600',
      snippet: 'Doanh thu phí bảo hiểm giữ đà tăng trưởng vững chắc 18.5% so với cùng kỳ, biên lợi nhuận an toàn cao và duy trì cổ tức ổn định.'
    }
  ];

  return (
    <section id="about-pti" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Blur BG */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#00377B]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F68632]/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        
        {/* PAGE HEADER & MISSION / VISION */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#001B45] text-white font-semibold text-xs tracking-wider uppercase mb-4 shadow-md">
              <Shield className="w-4 h-4 text-[#F68632]" />
              <span>Về PTI · Tổng Công ty Cổ phần Bảo hiểm Bưu điện</span>
            </div>
            <h1 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#001B45] leading-tight">
              Sứ mệnh gìn giữ sự bình an cho <span className="text-[#F68632]">mỗi gia đình Việt</span>
            </h1>
          </div>

          {/* Sứ mệnh & Tầm nhìn Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Sứ mệnh (Mission Card) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/80 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F68632]/10 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110" />
              
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F68632]/10 text-[#F68632] flex items-center justify-center shrink-0">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#F68632] uppercase tracking-wider block">Trụ cột định hướng</span>
                    <h2 className="font-serif-display text-2xl font-bold text-[#001B45]">Sứ mệnh</h2>
                  </div>
                </div>

                <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed">
                  <p className="font-serif-display text-xl sm:text-2xl font-bold text-[#001B45] leading-snug border-l-4 border-[#F68632] pl-4 italic">
                    "Gìn giữ sự bình an cho mỗi gia đình Việt."
                  </p>
                  <p>
                    Sức khỏe của bạn. Tài sản bạn gây dựng. Giấc ngủ ngon của gia đình bạn. Không ai thích nghĩ đến rủi ro — nhưng khi nó xảy ra mà chưa có gì bảo vệ, mọi thứ bạn đã xây có thể sụp đổ chỉ trong một sự kiện.
                  </p>
                  <p className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-sm text-slate-800 font-medium leading-relaxed">
                    PTICare ra đời để trả lời câu hỏi đó. Không phải bằng một tập hợp đồng dày đặc thuật ngữ — mà bằng một người bạn thực sự hiểu cuộc sống của bạn, một cộng đồng bảo an tương hỗ, chủ động bảo vệ những gì quan trọng, và luôn ở bên.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>PTI Care · Caring beyond insurance</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
            </div>

            {/* Tầm nhìn (Vision Card) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#001B45] via-[#002866] to-[#00377B] text-white rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#F68632] flex items-center justify-center shrink-0 border border-white/15">
                    <Eye className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-blue-200 uppercase tracking-wider block">Khát vọng tương lai</span>
                    <h2 className="font-serif-display text-2xl font-bold text-white">Tầm nhìn</h2>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-amber-300 leading-snug">
                    Một Việt Nam, nơi bảo an tương hỗ trở thành nếp sống.
                  </h3>
                  <p className="text-blue-100 text-base leading-relaxed bg-white/10 p-5 rounded-2xl border border-white/10 backdrop-blur-sm">
                    — Mỗi người được che chở bởi sự chuẩn bị tỉnh thức của chính mình và của cộng đồng.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 text-xs text-blue-200/80 flex items-center justify-between">
                <span>Khát vọng bảo an Việt Nam</span>
                <Sparkles className="w-4 h-4 text-amber-300" />
              </div>
            </div>

          </div>
        </div>

        {/* GIÁ TRỊ CỐT LÕI */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest text-[#F68632] uppercase block mb-2">
              Kim chỉ nam phục vụ
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#001B45]">
              Giá trị cốt lõi
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Những nguyên tắc cốt lõi định hướng mọi hành động của chúng tôi trong việc phục vụ khách hàng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 shadow-md border border-slate-200/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${val.color}`}>
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-300 group-hover:text-[#F68632] transition-colors">
                        {val.badge}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-lg font-bold text-[#001B45] group-hover:text-[#F68632] transition-colors">
                      {val.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      {val.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                    <span>PTI Core Value</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F68632]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BAN LÃNH ĐẠO */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-[#00377B] font-bold text-xs uppercase tracking-wider mb-2">
              <Users className="w-3.5 h-3.5" />
              <span>Đội ngũ điều hành</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#001B45]">
              Ban Lãnh Đạo
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Đội ngũ chuyên gia giàu kinh nghiệm dẫn dắt chiến lược phát triển vững mạnh của Bảo hiểm Bưu điện (PTI).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {executives.map((exec, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="h-64 overflow-hidden relative bg-slate-200">
                    <img
                      src={exec.image}
                      alt={exec.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#F68632] text-slate-950 font-bold text-[11px] uppercase tracking-wider inline-block mb-1">
                        {exec.title}
                      </span>
                      <h3 className="font-serif-display text-xl font-bold text-white leading-tight">
                        {exec.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {exec.bio}
                    </p>

                    {exec.quote && (
                      <div className="p-3 bg-amber-50 rounded-xl border-l-3 border-[#F68632] text-xs text-slate-800 italic font-serif-display">
                        "{exec.quote}"
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 px-6 bg-slate-50 border-t border-slate-100 text-[11px] font-bold text-[#00377B] flex items-center justify-between">
                  <span>Tổng Công ty PTI</span>
                  <ShieldCheck className="w-4 h-4 text-[#F68632]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GIẢI THƯỞNG & TRÁCH NHIỆM XÃ HỘI */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200/80">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-xs uppercase tracking-wider mb-2">
              <Award className="w-4 h-4 text-[#F68632]" />
              <span>Thành tựu & Phụng sự</span>
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#001B45]">
              Giải thưởng & Trách nhiệm xã hội
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {awards.map((award, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col justify-between hover:bg-amber-50/50 hover:border-[#F68632]/40 transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-white shadow-md border border-slate-200 flex items-center justify-center mx-auto text-[#F68632]">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="inline-block px-2 py-0.5 bg-[#001B45] text-white rounded text-[10px] font-bold">
                    {award.year}
                  </span>
                  <h3 className="font-bold text-sm text-[#001B45] leading-snug">
                    {award.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {award.org}
                  </p>
                  <p className="text-xs text-slate-600 leading-snug">
                    {award.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TIN TỨC - CẬP NHẬT MỚI NHẤT TỪ PTI */}
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-[#F68632] uppercase tracking-wider block mb-1">
                Bản tin doanh nghiệp
              </span>
              <h2 className="font-serif-display text-3xl font-bold text-[#001B45]">
                Tin tức — Cập nhật mới nhất từ PTI
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsHighlights.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveNewsModal(item)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl hover:border-[#F68632] transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#001B45] text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <span className="text-[11px] text-slate-400 font-semibold block">{item.date}</span>
                    <h3 className="font-bold text-sm text-[#001B45] group-hover:text-[#F68632] transition-colors line-clamp-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {item.snippet}
                    </p>
                  </div>
                </div>

                <div className="p-4 px-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#F68632]">
                  <span>Đọc bài viết</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TĂNG TRƯỞNG BỀN VỮNG */}
        <div className="bg-gradient-to-r from-[#001B45] via-[#002D6B] to-[#00377B] rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F68632]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-4 max-w-2xl relative z-10 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 font-bold text-xs uppercase tracking-wider border border-white/10">
              <TrendingUp className="w-4 h-4" />
              <span>Quan hệ cổ đông &amp; Đầu tư</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Tăng Trưởng Bền Vững
            </h2>
            <p className="text-blue-100 text-base leading-relaxed">
              Khám phá trang Quan hệ cổ đông để tìm hiểu sâu hơn về các số liệu và chiến lược tăng trưởng của PTI.
            </p>
          </div>

          <div className="shrink-0 relative z-10 w-full md:w-auto text-center">
            <button
              onClick={() => setShowFinancialModal(true)}
              className="w-full md:w-auto bg-[#F68632] hover:bg-[#e5721e] text-slate-950 font-bold px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/25 transition-all flex items-center justify-center gap-2 text-base"
            >
              <BarChart3 className="w-5 h-5" />
              <span>Xem hiệu quả tài chính</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>

      {/* Financial Performance Modal */}
      {showFinancialModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative border border-slate-100">
            
            <button
              onClick={() => setShowFinancialModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#001B45] text-[#F68632] flex items-center justify-center shrink-0">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#F68632] uppercase tracking-wider block">Báo cáo IR 2026</span>
                <h3 className="font-serif-display text-2xl font-bold text-[#001B45]">
                  Hiệu Quả Tài Chính &amp; Tăng Trưởng PTI
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                <span className="text-xs text-slate-500 font-medium block">Doanh thu phí gốc (6T/2026)</span>
                <strong className="text-xl font-bold text-[#001B45] font-mono mt-1 block">3.850 Tỷ VNĐ</strong>
                <span className="text-[11px] text-emerald-600 font-bold">▲ +18.5% yoy</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                <span className="text-xs text-slate-500 font-medium block">Vốn điều lệ</span>
                <strong className="text-xl font-bold text-[#001B45] font-mono mt-1 block">803.9 Tỷ VNĐ</strong>
                <span className="text-[11px] text-blue-600 font-bold">An toàn vốn 280%</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                <span className="text-xs text-slate-500 font-medium block">Cổ tức duy trì</span>
                <strong className="text-xl font-bold text-[#F68632] font-mono mt-1 block">12% - 15%</strong>
                <span className="text-[11px] text-slate-600 font-medium">Chi trả bằng tiền mặt</span>
              </div>
            </div>

            <div className="space-y-4 text-sm text-slate-700 leading-relaxed mb-8">
              <h4 className="font-bold text-[#001B45] text-base flex items-center gap-2">
                <PieChart className="w-4 h-4 text-[#F68632]" /> Điểm sáng chiến lược phát triển tài chính:
              </h4>
              <ul className="space-y-2 list-disc pl-5">
                <li>Duy trì thị phần Top 3 bảo hiểm xe cơ giới và Top 2 bảo hiểm con người tại Việt Nam.</li>
                <li>Tối ưu tỉ lệ bồi thường nhờ hệ thống định phí rủi ro bằng AI và E-Claim tự động.</li>
                <li>Đầu tư mở rộng hạ tầng số hóa và tích hợp hệ sinh thái bảo an IPA Living.</li>
              </ul>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
                <FileText className="w-4 h-4 text-[#F68632]" />
                <span>Báo cáo tài chính chi tiết 2026 (.PDF)</span>
              </div>
              <button
                onClick={() => alert('Đang tải tài liệu Báo cáo Tài chính Cổ đông PTI...')}
                className="bg-[#001B45] hover:bg-[#00377B] text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1"
              >
                <span>Tải Báo Cáo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* News Item Detail Modal */}
      {activeNewsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative border border-slate-100">
            <button
              onClick={() => setActiveNewsModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F68632]/10 text-[#F68632]">
                {activeNewsModal.category}
              </span>
              <span className="text-xs text-slate-400">• {activeNewsModal.date}</span>
            </div>

            <h3 className="font-serif-display text-2xl font-bold text-[#001B45] leading-snug">
              {activeNewsModal.title}
            </h3>

            <div className="my-5 h-56 rounded-2xl overflow-hidden">
              <img src={activeNewsModal.image} alt={activeNewsModal.title} className="w-full h-full object-cover" />
            </div>

            <p className="text-sm text-slate-700 leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-200">
              {activeNewsModal.snippet}
            </p>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveNewsModal(null)}
                className="bg-[#001B45] text-white px-5 py-2.5 rounded-xl text-xs font-bold"
              >
                Đóng bài viết
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
