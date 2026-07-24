import React, { useState } from 'react';
import { HOSPITALS_DATA, GARAGES_DATA, MOCK_CONTRACTS } from '../data/insuranceData';
import { Hospital, Garage, ContractInfo } from '../types';
import { Search, MapPin, Phone, Hospital as HospitalIcon, Car, FileText, CheckCircle2, ShieldAlert } from 'lucide-react';

export const LookupSupportSection: React.FC = () => {
  const [activeTab, setActiveCategory] = useState<'hospitals' | 'garages' | 'contract' | 'claimGuide'>('hospitals');

  // Search states
  const [provinceFilter, setProvinceFilter] = useState<string>('Tất cả');
  const [searchKeyword, setSearchKeyword] = useState<string>('');

  // Contract lookup
  const [contractPhone, setContractPhone] = useState<string>('');
  const [searchedContract, setSearchedContract] = useState<ContractInfo | null | 'not_found'>(null);

  const filteredHospitals = HOSPITALS_DATA.filter((h) => {
    const matchesProvince = provinceFilter === 'Tất cả' || h.province === provinceFilter;
    const matchesKeyword = h.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                           h.address.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchesProvince && matchesKeyword;
  });

  const filteredGarages = GARAGES_DATA.filter((g) => {
    const matchesProvince = provinceFilter === 'Tất cả' || g.province === provinceFilter;
    const matchesKeyword = g.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                           g.address.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchesProvince && matchesKeyword;
  });

  const handleSearchContract = (e: React.FormEvent) => {
    e.preventDefault();
    const result = MOCK_CONTRACTS[contractPhone.trim()];
    if (result) {
      setSearchedContract(result);
    } else {
      setSearchedContract('not_found');
    }
  };

  return (
    <section id="lookup" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <span className="text-xs font-bold tracking-widest text-[#F68632] uppercase">
            Tiện ích &amp; Hỗ trợ khách hàng
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#001B45]">
            Mạng Lưới Dịch Vụ &amp; Tra Cứu
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Dễ dàng tìm kiếm bệnh viện bảo lãnh viện phí direct, gara sửa chữa liên kết và tra cứu hợp đồng của bạn.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10 border-b border-slate-100 pb-4">
          <button
            onClick={() => setActiveCategory('hospitals')}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'hospitals'
                ? 'bg-[#00377B] text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <HospitalIcon className="w-4 h-4" /> Bệnh viện Bảo lãnh
          </button>

          <button
            onClick={() => setActiveCategory('garages')}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'garages'
                ? 'bg-[#00377B] text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Car className="w-4 h-4" /> Gara Liên kết PTI
          </button>

          <button
            onClick={() => setActiveCategory('contract')}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'contract'
                ? 'bg-[#00377B] text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" /> Tra cứu Hợp đồng
          </button>

          <button
            onClick={() => setActiveCategory('claimGuide')}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'claimGuide'
                ? 'bg-[#00377B] text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <ShieldAlert className="w-4 h-4" /> Hướng dẫn Bồi thường
          </button>
        </div>

        {/* Tab 1 & 2: Hospital & Garage Search Filters */}
        {(activeTab === 'hospitals' || activeTab === 'garages') && (
          <div>
            <div className="bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-200 mb-8 max-w-4xl mx-auto flex flex-col sm:flex-row gap-4">
              
              {/* Province dropdown */}
              <div className="w-full sm:w-48 shrink-0">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Tỉnh / Thành phố
                </label>
                <select
                  value={provinceFilter}
                  onChange={(e) => setProvinceFilter(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#00377B]"
                >
                  <option value="Tất cả">Tất cả Tỉnh/Thành</option>
                  <option value="Hà Nội">Hà Nội</option>
                  <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                  <option value="Đà Nẵng">Đà Nẵng</option>
                  <option value="Cần Thơ">Cần Thơ</option>
                </select>
              </div>

              {/* Keyword Input */}
              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Từ khóa tìm kiếm
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    placeholder={activeTab === 'hospitals' ? 'Nhập tên bệnh viện, địa chỉ, quận...' : 'Nhập tên gara, thương hiệu xe...'}
                    className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#00377B]"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

            </div>

            {/* Hospital Results */}
            {activeTab === 'hospitals' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                {filteredHospitals.map((hospital) => (
                  <div key={hospital.id} className="p-6 rounded-2xl border border-slate-200 hover:border-sky-300 hover:shadow-md transition-all bg-white flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-[#2E86AB]">
                          {hospital.type}
                        </span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                          {hospital.guaranteeType}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-base mb-2">
                        {hospital.name}
                      </h4>
                      <p className="text-xs text-slate-600 flex items-start gap-1.5 mb-2">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <span>{hospital.address}</span>
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <a href={`tel:${hospital.phone}`} className="text-xs font-bold text-[#00377B] flex items-center gap-1 hover:underline">
                        <Phone className="w-3.5 h-3.5 text-[#F68632]" /> {hospital.phone}
                      </a>
                      <span className="text-xs text-slate-400 font-medium">{hospital.province}</span>
                    </div>
                  </div>
                ))}
                {filteredHospitals.length === 0 && (
                  <div className="col-span-full text-center py-12 text-slate-500 text-sm">
                    Không tìm thấy cơ sở y tế phù hợp với tìm kiếm của bạn.
                  </div>
                )}
              </div>
            )}

            {/* Garage Results */}
            {activeTab === 'garages' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                {filteredGarages.map((garage) => (
                  <div key={garage.id} className="p-6 rounded-2xl border border-slate-200 hover:border-amber-300 hover:shadow-md transition-all bg-white flex flex-col justify-between">
                    <div>
                      <div className="mb-2">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-amber-100 text-amber-900">
                          Chuyên: {garage.brandFocus}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-base mb-2">
                        {garage.name}
                      </h4>
                      <p className="text-xs text-slate-600 flex items-start gap-1.5 mb-2">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <span>{garage.address}</span>
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <a href={`tel:${garage.phone}`} className="text-xs font-bold text-[#00377B] flex items-center gap-1 hover:underline">
                        <Phone className="w-3.5 h-3.5 text-[#F68632]" /> {garage.phone}
                      </a>
                      <span className="text-xs text-slate-400 font-medium">{garage.province}</span>
                    </div>
                  </div>
                ))}
                {filteredGarages.length === 0 && (
                  <div className="col-span-full text-center py-12 text-slate-500 text-sm">
                    Không tìm thấy Gara liên kết phù hợp với tìm kiếm của bạn.
                  </div>
                )}
              </div>
            )}

          </div>
        )}

        {/* Tab 3: Contract Lookup */}
        {activeTab === 'contract' && (
          <div className="max-w-2xl mx-auto bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200">
            <h3 className="font-serif-display text-xl font-bold text-[#001B45] mb-2 text-center">
              Tra Cứu Hợp Đồng Bảo Hiểm Online
            </h3>
            <p className="text-xs text-slate-600 text-center mb-6">
              Thử tra cứu với số điện thoại thử nghiệm mẫu: <strong className="font-mono text-blue-900 bg-blue-100 px-2 py-0.5 rounded">0912345678</strong> hoặc <strong className="font-mono text-blue-900 bg-blue-100 px-2 py-0.5 rounded">0987654321</strong>
            </p>

            <form onSubmit={handleSearchContract} className="flex gap-2 mb-6">
              <input
                type="text"
                value={contractPhone}
                onChange={(e) => setContractPhone(e.target.value)}
                placeholder="Nhập số điện thoại đăng ký hợp đồng..."
                className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#00377B]"
              />
              <button
                type="submit"
                className="bg-[#00377B] hover:bg-[#001B45] text-white font-bold px-6 py-3 rounded-xl text-sm transition-all"
              >
                Tra cứu
              </button>
            </form>

            {/* Result Box */}
            {searchedContract === 'not_found' && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs text-center">
                Không tìm thấy thông tin hợp đồng ứng với số điện thoại này. Vui lòng kiểm tra lại hoặc liên hệ tổng đài 1900 545475.
              </div>
            )}

            {searchedContract && searchedContract !== 'not_found' && (
              <div className="bg-white p-6 rounded-2xl border border-blue-200 shadow-md space-y-4">
                <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Mã Hợp Đồng</span>
                    <span className="font-mono font-bold text-[#00377B] text-sm">{searchedContract.contractNo}</span>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    searchedContract.status === 'Đang hiệu lực' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {searchedContract.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-500 block">Tên khách hàng:</span>
                    <strong className="text-slate-900 text-sm">{searchedContract.customerName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Sản phẩm:</span>
                    <strong className="text-[#F68632] text-sm">{searchedContract.productName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Ngày bắt đầu:</span>
                    <strong className="text-slate-800">{searchedContract.startDate}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Ngày hết hạn:</span>
                    <strong className="text-slate-800">{searchedContract.endDate}</strong>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-slate-100">
                    <span className="text-slate-500 block">Mức trách nhiệm bảo vệ:</span>
                    <strong className="text-emerald-700 text-base font-serif-display">{searchedContract.insuredSum}</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Claim Guide */}
        {activeTab === 'claimGuide' && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#00377B] text-white font-serif-display font-bold text-xl flex items-center justify-center mx-auto">
                1
              </div>
              <h4 className="font-bold text-[#001B45] text-base">Thông báo sự cố 24/7</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Gọi Hotline <strong>1900 545475</strong> hoặc thông báo qua ứng dụng di động ngay khi xảy ra sự cố y tế hoặc tai nạn giao thông.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#F68632] text-slate-950 font-serif-display font-bold text-xl flex items-center justify-center mx-auto">
                2
              </div>
              <h4 className="font-bold text-[#001B45] text-base">Gửi hồ sơ online</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Chụp ảnh chứng từ y tế, hóa đơn, giấy ra viện hoặc biên bản hiện trường gửi trực tiếp lên cổng thông tin PTI Care.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white font-serif-display font-bold text-xl flex items-center justify-center mx-auto">
                3
              </div>
              <h4 className="font-bold text-[#001B45] text-base">Nhận bồi thường siêu tốc</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                PTI thẩm định và chuyển khoản chi trả trực tiếp vào tài khoản ngân hàng của bạn trong vòng 3 – 5 ngày làm việc.
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
