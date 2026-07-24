import React, { useState } from 'react';
import { 
  FileText, Download, Calendar, Search, Filter, Shield, Building2, 
  CheckCircle2, FileCheck, Award, ExternalLink, ArrowDownToLine
} from 'lucide-react';

interface DocumentItem {
  id: string;
  title: string;
  category: 'financial' | 'annual' | 'governance' | 'charter' | 'legal' | 'shareholder';
  date: string;
  fileType: string;
  fileSize: string;
  description?: string;
}

export const ShareholdersPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'financial' | 'annual' | 'governance' | 'charter' | 'legal' | 'shareholder'>('financial');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadSuccessMessage, setDownloadSuccessMessage] = useState<string | null>(null);

  const tabs = [
    { id: 'financial', label: 'Báo cáo tài chính' },
    { id: 'annual', label: 'Báo cáo thường niên' },
    { id: 'governance', label: 'Báo cáo quản trị' },
    { id: 'charter', label: 'Điều lệ' },
    { id: 'legal', label: 'Văn bản pháp luật' },
    { id: 'shareholder', label: 'Thông tin cổ đông' },
  ] as const;

  const documents: DocumentItem[] = [
    // 1. Báo cáo tài chính
    {
      id: 'fin-01',
      title: 'Báo cáo Tài chính Kiểm toán Hợp nhất Quý II/2026',
      category: 'financial',
      date: '02/06/2026',
      fileType: 'PDF',
      fileSize: '3.8 MB',
      description: 'Báo cáo tài chính kiểm toán hợp nhất Quý 2 năm 2026 đã được kiểm toán độc lập.'
    },
    {
      id: 'fin-02',
      title: 'Báo cáo Tài chính Kiểm toán Hợp nhất Quý I/2026',
      category: 'financial',
      date: '15/04/2026',
      fileType: 'PDF',
      fileSize: '3.5 MB',
      description: 'Kết quả kinh doanh và bảng cân đối kế toán Quý 1/2026.'
    },
    {
      id: 'fin-03',
      title: 'Báo cáo Tài chính Kiểm toán Hợp nhất năm 2025',
      category: 'financial',
      date: '28/02/2026',
      fileType: 'PDF',
      fileSize: '5.2 MB',
      description: 'Báo cáo tài chính hợp nhất kiểm toán cả năm 2025 công bố theo quy định.'
    },
    {
      id: 'fin-04',
      title: 'Báo cáo Tài chính Bán niên 2025 đã Soát xét',
      category: 'financial',
      date: '15/08/2025',
      fileType: 'PDF',
      fileSize: '4.1 MB'
    },

    // 2. Báo cáo thường niên
    {
      id: 'ann-01',
      title: 'Báo cáo Thường niên PTI Care 2025 - Hành trình Nếp sống Bảo An',
      category: 'annual',
      date: '20/03/2026',
      fileType: 'PDF',
      fileSize: '12.4 MB',
      description: 'Tổng quan hoạt động kinh doanh, chiến lược bền vững và định hướng phát triển 2026.'
    },
    {
      id: 'ann-02',
      title: 'Báo cáo Thường niên Tổng Công ty Cổ phần Bảo hiểm Bưu điện 2024',
      category: 'annual',
      date: '25/03/2025',
      fileType: 'PDF',
      fileSize: '10.8 MB'
    },

    // 3. Báo cáo quản trị
    {
      id: 'gov-01',
      title: 'Báo cáo Tình hình Quản trị Công ty 6 tháng đầu năm 2026',
      category: 'governance',
      date: '15/07/2026',
      fileType: 'PDF',
      fileSize: '2.1 MB',
      description: 'Báo cáo quản trị công ty định kỳ 6 tháng đầu năm 2026 nộp Ủy ban Chứng khoán.'
    },
    {
      id: 'gov-02',
      title: 'Báo cáo Tình hình Quản trị Công ty cả năm 2025',
      category: 'governance',
      date: '20/01/2026',
      fileType: 'PDF',
      fileSize: '2.4 MB'
    },
    {
      id: 'gov-03',
      title: 'Quy chế Quản trị Nội bộ Công ty Cổ phần Bảo hiểm Bưu điện',
      category: 'governance',
      date: '10/11/2025',
      fileType: 'PDF',
      fileSize: '1.8 MB'
    },

    // 4. Điều lệ
    {
      id: 'cha-01',
      title: 'Điều lệ Tổ chức và Hoạt động Tổng Công ty Cổ phần Bảo hiểm Bưu điện (Sửa đổi 2026)',
      category: 'charter',
      date: '25/04/2026',
      fileType: 'PDF',
      fileSize: '4.5 MB',
      description: 'Văn bản Điều lệ mới nhất đã được ĐHĐCĐ thông qua ngày 25/04/2026.'
    },
    {
      id: 'cha-02',
      title: 'Quy chế Hoạt động của Hội đồng Quản trị PTI',
      category: 'charter',
      date: '12/05/2025',
      fileType: 'PDF',
      fileSize: '1.6 MB'
    },

    // 5. Văn bản pháp luật
    {
      id: 'leg-01',
      title: 'Luật Kinh doanh Bảo hiểm số 08/2022/QH15 & Văn bản Hướng dẫn Thi hành',
      category: 'legal',
      date: '10/01/2026',
      fileType: 'PDF',
      fileSize: '6.2 MB',
      description: 'Tổng hợp quy định pháp luật về kinh doanh bảo hiểm phi nhân thọ áp dụng tại Việt Nam.'
    },
    {
      id: 'leg-02',
      title: 'Nghị định 67/2023/NĐ-CP về Bảo hiểm Bắt buộc TNDS Xe Cơ Giới',
      category: 'legal',
      date: '15/09/2025',
      fileType: 'PDF',
      fileSize: '2.8 MB'
    },
    {
      id: 'leg-03',
      title: 'Thông tư Hướng dẫn Công bố Thông tin trên Thị trường Chứng khoán',
      category: 'legal',
      date: '05/03/2025',
      fileType: 'PDF',
      fileSize: '1.9 MB'
    },

    // 6. Thông tin cổ đông
    {
      id: 'sh-01',
      title: 'Nghị quyết Đại hội Đồng Cổ đông Thường niên năm 2026',
      category: 'shareholder',
      date: '25/04/2026',
      fileType: 'PDF',
      fileSize: '2.9 MB',
      description: 'Nghị quyết và biên bản họp ĐHĐCĐ thường niên 2026 về chỉ tiêu kinh doanh và cổ tức.'
    },
    {
      id: 'sh-02',
      title: 'Thông báo Ngày Đăng ký Cuối cùng Chốt Danh sách Cổ đông Nhận Cổ tức 2025',
      category: 'shareholder',
      date: '10/05/2026',
      fileType: 'PDF',
      fileSize: '1.2 MB',
      description: 'Thông báo chi trả cổ tức bằng tiền mặt tỉ lệ 12%.'
    },
    {
      id: 'sh-03',
      title: 'Tài liệu Họp Đại hội Đồng Cổ đông Thường niên 2026',
      category: 'shareholder',
      date: '05/04/2026',
      fileType: 'PDF',
      fileSize: '8.4 MB'
    },
    {
      id: 'sh-04',
      title: 'Thông báo Thay đổi Nhân sự Thành viên HĐQT và Ban Kiểm soát',
      category: 'shareholder',
      date: '20/02/2026',
      fileType: 'PDF',
      fileSize: '1.1 MB'
    }
  ];

  const filteredDocuments = documents.filter((doc) => {
    const matchesTab = doc.category === activeTab;
    const matchesSearch = searchQuery === '' || 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (doc.description && doc.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const handleDownload = (docTitle: string) => {
    setDownloadSuccessMessage(`Đã khởi tạo tải xuống: ${docTitle}`);
    setTimeout(() => {
      setDownloadSuccessMessage(null);
    }, 4000);
  };

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* HEADER HERO */}
      <section className="bg-gradient-to-r from-[#001B45] via-[#002866] to-[#00377B] text-white py-16 px-4 sm:px-6 lg:px-8 shadow-md">
        <div className="max-w-7xl mx-auto space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-300 font-bold text-xs uppercase tracking-wider border border-white/10">
            <Building2 className="w-4 h-4 text-[#F68632]" />
            <span>Quan Hệ Cổ Đông · Investor Relations</span>
          </div>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-bold text-white leading-tight">
            Báo cáo &amp; Tài liệu công bố
          </h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Minh bạch thông tin theo chuẩn mực quản trị doanh nghiệp cao nhất. Tra cứu và tải xuống toàn bộ báo cáo tài chính, tài liệu cổ đông và quy chế pháp lý của PTI.
          </p>
        </div>
      </section>

      {/* DOWNLOAD SUCCESS TOAST */}
      {downloadSuccessMessage && (
        <div className="fixed top-24 right-4 z-50 bg-emerald-700 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-500 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span className="text-xs font-bold">{downloadSuccessMessage}</span>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* TABS NAVIGATION */}
        <div className="bg-white rounded-3xl p-3 shadow-sm border border-slate-200 mb-8 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-2 min-w-max">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#001B45] text-white shadow-md'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <FileText className={`w-4 h-4 ${isActive ? 'text-[#F68632]' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SEARCH & FILTER BAR */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm tài liệu, báo cáo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#00377B]"
            />
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Hiển thị <strong className="text-[#001B45]">{filteredDocuments.length}</strong> tài liệu công bố
          </div>
        </div>

        {/* DOCUMENTS LIST GRID */}
        {filteredDocuments.length > 0 ? (
          <div className="space-y-4">
            {filteredDocuments.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#F68632] flex items-center justify-center shrink-0 border border-amber-100 group-hover:bg-[#001B45] group-hover:text-white transition-colors">
                    <FileCheck className="w-6 h-6" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-bold text-sm sm:text-base text-[#001B45] group-hover:text-[#F68632] transition-colors leading-snug">
                      {doc.title}
                    </h3>
                    {doc.description && (
                      <p className="text-xs text-slate-500 line-clamp-2">{doc.description}</p>
                    )}
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono pt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{doc.date}</span>
                      </span>
                      <span>•</span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">
                        {doc.fileType} ({doc.fileSize})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <button
                    onClick={() => handleDownload(doc.title)}
                    className="w-full sm:w-auto bg-[#001B45] hover:bg-[#F68632] hover:text-slate-950 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    <ArrowDownToLine className="w-4 h-4" />
                    <span>Tải xuống</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-500 space-y-3">
            <FileText className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="font-bold text-base text-[#001B45]">Không tìm thấy tài liệu phù hợp</h3>
            <p className="text-xs">Vui lòng thử từ khóa khác hoặc chuyển sang tab loại báo cáo khác.</p>
          </div>
        )}

      </section>

    </div>
  );
};
