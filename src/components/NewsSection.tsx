import React, { useState } from 'react';
import { Newspaper, Bell, Calendar, ChevronRight, X, Shield, ArrowRight, Search, FileText } from 'lucide-react';

interface NewsItem {
  id: string;
  category: 'news' | 'notice';
  categoryLabel: string;
  title: string;
  date: string;
  summary: string;
  content: string[];
  author?: string;
  badge: string;
}

const NEWS_DATA: NewsItem[] = [
  {
    id: 'news-1',
    category: 'news',
    categoryLabel: 'Tin tức PTI Care',
    badge: 'Sự kiện nổi bật',
    title: 'PTI Care ra mắt hệ sinh thái Tháp Bảo An nâng tầm bảo vệ sức khỏe cho triệu gia đình Việt',
    date: '20/07/2026',
    author: 'Ban Truyền thông PTI Care',
    summary: 'Mô hình Tháp Bảo An tích hợp 3 tầng bảo vệ Health - Wealth - Growth nhằm kiến tạo giải pháp bảo an trọn đời, kết hợp dịch vụ bồi thường số hóa E-Claim 24/7.',
    content: [
      'Ngày 20/07/2026, Tổng Công ty Cổ phần Bảo hiểm Bưu điện (PTI Care) chính thức công bố chiến lược thương hiệu mới và ra mắt triết lý Tháp Bảo An.',
      'Được thiết kế dựa trên nghiên cứu sâu sắc về nhu cầu thực tế của các gia đình Việt Nam hiện đại, Tháp Bảo An được cấu thành từ 3 tầng vững chắc:',
      '• Tầng Nền (Health): Tập trung bảo vệ sức khỏe y tế, sinh mạng và di chuyển an toàn.',
      '• Tầng Giữa (Wealth): Bảo vệ tài sản nhà ở, xe cơ giới và dòng tiền kinh doanh khỏi các biến cố rủi ro.',
      '• Đỉnh Tháp (Growth): Giải pháp tương hỗ bảo an, quản trị rủi ro doanh nghiệp và đặc quyền IPA Living.',
      'Đại diện PTI Care chia sẻ: "Chúng tôi không chỉ bán một sản phẩm bảo hiểm đơn thuần, mà cung cấp một dịch vụ phụng sự tận tâm, đồng hành cùng khách hàng từ khâu tư vấn, chăm sóc đến hỗ trợ bồi thường siêu tốc."'
    ]
  },
  {
    id: 'news-2',
    category: 'news',
    categoryLabel: 'Tin tức PTI Care',
    badge: 'Cẩm nang sức khỏe',
    title: 'Hướng dẫn sử dụng dịch vụ Bảo lãnh viện phí trực tiếp qua ứng dụng điện tử PTI Care',
    date: '15/07/2026',
    author: 'Trung tâm Bồi thường Con người',
    summary: 'Chỉ với 3 bước đơn giản trên điện thoại thông minh, khách hàng PTI Health có thể khám chữa bệnh tại 300+ Bệnh viện quốc tế mà không cần đặt cọc tiền mặt.',
    content: [
      'Nhằm tối ưu hóa trải nghiệm khách hàng và cắt giảm thời gian chờ đợi tại bệnh viện, PTI Care đã nâng cấp tính năng Thẻ Bảo lãnh Y tế Điện tử (E-Card) tích hợp mã QR cá nhân.',
      'Quy trình sử dụng vô cùng thuận tiện:',
      '1. Bước 1: Mở ứng dụng PTI Care và xuất trình Thẻ E-Card mã QR tại Lễ tân Bảo lãnh viện phí của Bệnh viện.',
      '2. Bước 2: Bệnh viện tra cứu hạn mức bảo lãnh và xác nhận hồ sơ tự động trong vòng 15-30 phút.',
      '3. Bước 3: Khách hàng hoàn tất khám chữa bệnh mà không cần ứng trước chi phí thuộc phạm vi bảo hiểm.',
      'Mạng lưới bảo lãnh hiện tại bao gồm các hệ thống bệnh viện hàng đầu như Vinmec, Hồng Ngọc, Hoàn Mỹ, Chợ Rẫy, FV Hospital và hơn 300 phòng khám chất lượng cao toàn quốc.'
    ]
  },
  {
    id: 'news-3',
    category: 'news',
    categoryLabel: 'Tin tức PTI Care',
    badge: 'Đặc quyền Sống An',
    title: 'Khám phá đặc quyền Sống An và các giải pháp chăm sóc sức khỏe chủ động năm 2026',
    date: '08/07/2026',
    author: 'Hệ sinh thái IPA Living',
    summary: 'Khách hàng tham gia hợp đồng PTI Care được tặng ngay gói tầm soát sức khỏe chuyên sâu và voucher ưu đãi chăm sóc sức khỏe tinh thần.',
    content: [
      'Nằm trong chuỗi chương trình "Sống An - Sống Khỏe cùng PTI", năm 2026 đánh dấu bước đột phá với việc tặng thêm các đặc quyền y tế dự phòng dành riêng cho chủ hợp đồng.',
      'Các ưu đãi nổi bật bao gồm:',
      '• Voucher kiểm tra sức khỏe tổng quát & xét nghiệm tầm soát ung thư sớm tại các đối tác y tế chất lượng cao.',
      '• Miễn phí tham gia các buổi hội thảo tư vấn dinh dưỡng và quản trị căng thẳng cùng chuyên gia y khoa.',
      '• Tích điểm thưởng quy đổi quà tặng gia dụng thông minh và ưu đãi du lịch nghỉ dưỡng từ đối tác IPA Living.'
    ]
  },
  {
    id: 'notice-1',
    category: 'notice',
    categoryLabel: 'Thông báo',
    badge: 'Mới nhất',
    title: 'Cập nhật danh sách Bệnh viện & Phòng khám Bảo lãnh viện phí mới nhất quý III/2026',
    date: '22/07/2026',
    author: 'Khối Dịch vụ Khách hàng',
    summary: 'PTI Care thông báo mở rộng thêm 25 cơ sở y tế mới gia nhập hệ thống Bảo lãnh viện phí trực tiếp tại Hà Nội, TP.HCM, Đà Nẵng và Cần Thơ.',
    content: [
      'Bảo hiểm Bưu điện (PTI Care) trân trọng thông báo đến Quý khách hàng về việc mở rộng danh sách cơ sở y tế liên kết Bảo lãnh viện phí trực tiếp áp dụng từ tháng 07/2026.',
      'Danh sách bổ sung mới bao gồm các bệnh viện đa khoa quốc tế, phòng khám nha khoa cao cấp và trung tâm y tế kỹ thuật cao tại các tỉnh thành trọng điểm.',
      'Quý khách hàng có thể tra cứu danh sách chi tiết, địa chỉ và số điện thoại liên hệ trực tiếp trên tính năng "Tra cứu Bệnh viện Bảo lãnh" trên website hoặc ứng dụng di động PTI Care.'
    ]
  },
  {
    id: 'notice-2',
    category: 'notice',
    categoryLabel: 'Thông báo',
    badge: 'Tổng đài 24/7',
    title: 'Lịch phục vụ Tổng đài Hotline 1900 545475 và Dịch vụ Cứu hộ PTISOS 24/7',
    date: '10/07/2026',
    author: 'Trung tâm Cứu hộ PTISOS',
    summary: 'Đội cứu hộ PTISOS và Hotline 1900 545475 duy trì hoạt động thông suốt 24h/ngày, 7 ngày/tuần, sẵn sàng hỗ trợ khách hàng trong mọi tình huống.',
    content: [
      'Để đảm bảo sự an tâm tuyệt đối cho Quý khách hàng trên mọi hành trình, PTI Care trân trọng thông báo:',
      '• Tổng đài chăm sóc khách hàng & tiếp nhận bồi thường 1900 545475 duy trì hoạt động 24/7/365.',
      '• Đội xe cứu hộ PTISOS cẩu kéo, kích bình ắc quy, thay lốp dự phòng hoạt động liên tục không nghỉ Lễ Tết.',
      'Trong trường hợp xảy ra sự cố va chạm xe hoặc nhập viện khẩn cấp, Quý khách vui lòng gọi ngay Hotline 1900 545475 để được hướng dẫn xử lý kịp thời.'
    ]
  },
  {
    id: 'notice-3',
    category: 'notice',
    categoryLabel: 'Thông báo',
    badge: 'Hướng dẫn bồi thường',
    title: 'Hướng dẫn nộp hồ sơ bồi thường trực tuyến và tra cứu tiến độ xử lý 24/7',
    date: '02/07/2026',
    author: 'Khối Công nghệ & Bồi thường',
    summary: 'Rút ngắn thời gian giải quyết bồi thường xuống dưới 24h đối với hồ sơ trực tuyến E-Claim qua cổng thông tin PTI Care.',
    content: [
      'Nhằm nâng cao tính minh bạch và tốc độ giải quyết quyền lợi bảo hiểm, PTI Care triển khai tính năng theo dõi tiến độ bồi thường trực tuyến.',
      'Khách hàng chỉ cần chụp ảnh hóa đơn, chứng từ y tế hoặc biên bản sự cố và tải lên hệ thống.',
      'Trạng thái hồ sơ được cập nhật thời gian thực (Real-time) qua tin nhắn SMS và thông báo ứng dụng:',
      '• Trạng thái 1: Đã nhận hồ sơ điện tử',
      '• Trạng thái 2: Đang thẩm định & xác minh',
      '• Trạng thái 3: Đã phê duyệt phương án bồi thường',
      '• Trạng thái 4: Chuyển khoản thành công vào tài khoản ngân hàng của khách hàng.'
    ]
  }
];

export const NewsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'news' | 'notice'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const filteredNews = NEWS_DATA.filter(item => {
    const matchesTab = activeTab === 'all' || item.category === activeTab;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section id="news" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F68632]/10 text-[#F68632] font-semibold text-xs tracking-wider uppercase mb-3">
            <Newspaper className="w-4 h-4" />
            <span>Tin tức & Thông báo</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#001B45] leading-tight">
            Tin tức nổi bật & Thông báo chính thức từ <span className="text-[#F68632]">PTI Care</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Cập nhật các chương trình ưu đãi, hướng dẫn bồi thường, cẩm nang sức khỏe và thông báo mới nhất.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-100">
          
          {/* Tabs */}
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            <button
              id="news-all"
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === 'all'
                  ? 'bg-[#001B45] text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Tất cả bài viết
            </button>
            <button
              id="news-pti"
              onClick={() => setActiveTab('news')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all whitespace-nowrap ${
                activeTab === 'news'
                  ? 'bg-[#001B45] text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Newspaper className="w-4 h-4 text-[#F68632]" />
              Tin tức PTI Care
            </button>
            <button
              id="news-notices"
              onClick={() => setActiveTab('notice')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all whitespace-nowrap ${
                activeTab === 'notice'
                  ? 'bg-[#001B45] text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Bell className="w-4 h-4 text-amber-500" />
              Thông báo
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm tin tức, thông báo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#F68632] transition-colors"
            />
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedNews(item)}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 hover:border-[#F68632]/50 hover:bg-white hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    item.category === 'news' 
                      ? 'bg-blue-100 text-[#00377B]' 
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {item.categoryLabel}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.date}</span>
                  </div>
                </div>

                <h3 className="font-serif-display text-lg font-bold text-[#001B45] group-hover:text-[#F68632] transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#F68632]">
                <span>Đọc chi tiết</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <FileText className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <p className="text-slate-600 font-medium">Không tìm thấy bài viết hoặc thông báo phù hợp.</p>
          </div>
        )}

      </div>

      {/* Detail Modal */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative border border-slate-100">
            
            <button
              onClick={() => setSelectedNews(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F68632]/10 text-[#F68632]">
                {selectedNews.categoryLabel}
              </span>
              <span className="text-xs text-slate-400">• {selectedNews.date}</span>
            </div>

            <h3 className="font-serif-display text-2xl font-bold text-[#001B45] leading-snug">
              {selectedNews.title}
            </h3>

            {selectedNews.author && (
              <p className="text-xs text-slate-500 font-medium mt-2">
                Tác giả / Nguồn: <span className="text-slate-800 font-semibold">{selectedNews.author}</span>
              </p>
            )}

            <div className="my-6 p-4 bg-slate-50 rounded-2xl border-l-4 border-[#F68632] text-sm text-slate-700 font-medium italic">
              {selectedNews.summary}
            </div>

            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              {selectedNews.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Shield className="w-4 h-4 text-[#F68632]" />
                <span>Bảo hiểm Bưu điện (PTI Care)</span>
              </div>
              <button
                onClick={() => setSelectedNews(null)}
                className="bg-[#001B45] hover:bg-[#00377B] text-white px-5 py-2.5 rounded-xl font-bold text-xs transition-all"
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
