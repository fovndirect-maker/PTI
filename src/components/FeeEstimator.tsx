import React, { useState } from 'react';
import { Calculator, Shield, Car, Home, Plane, CheckCircle2, ArrowRight } from 'lucide-react';

interface FeeEstimatorProps {
  onOpenConsultation: (productName: string, estimatedFee?: number) => void;
}

export const FeeEstimator: React.FC<FeeEstimatorProps> = ({ onOpenConsultation }) => {
  const [calcType, setCalcType] = useState<'health' | 'car' | 'homes' | 'travel'>('health');

  // Health inputs
  const [ageGroup, setAgeGroup] = useState<'18-35' | '36-50' | '51-65'>('18-35');
  const [outpatient, setOutpatient] = useState(true);
  const [dental, setDental] = useState(false);

  // Car inputs
  const [carValue, setCarValue] = useState<number>(600); // triệu VNĐ
  const [carSeat, setCarSeat] = useState<number>(5);
  const [hydroStrike, setHydroStrike] = useState(true);

  // Home inputs
  const [homeType, setHomeType] = useState<'apartment' | 'house'>('apartment');
  const [homeValue, setHomeValue] = useState<number>(2000); // triệu VNĐ

  // Travel inputs
  const [travelScope, setTravelScope] = useState<'domestic' | 'asia' | 'global'>('asia');
  const [travelDays, setTravelDays] = useState<number>(7);

  // Calculation logic
  const calculateFee = (): { fee: number; productName: string; details: string[] } => {
    if (calcType === 'health') {
      let base = 2200000;
      if (ageGroup === '36-50') base = 3500000;
      if (ageGroup === '51-65') base = 5800000;
      if (outpatient) base += 1200000;
      if (dental) base += 800000;

      return {
        fee: base,
        productName: `PTI Health (${ageGroup} tuổi)`,
        details: [
          'Bảo lãnh viện phí trực tiếp 24/7',
          'Nội trú & phẫu thuật tới 250.000.000 VNĐ',
          outpatient ? 'Đã gồm điều trị Ngoại trú' : 'Chưa gồm Ngoại trú',
          dental ? 'Đã gồm chăm sóc Nha khoa' : 'Chưa gồm Nha khoa',
        ],
      };
    }

    if (calcType === 'car') {
      // ~1.3% value + addons
      let base = Math.round(carValue * 1000000 * 0.013);
      if (hydroStrike) base += 500000;
      base += carSeat * 20000; // TNDS phụ

      return {
        fee: Math.max(base, 1500000),
        productName: `PTISOS - Bảo hiểm Thân vỏ Ô tô (${carValue} triệu)`,
        details: [
          'Tổn thất thân vỏ, va chạm, cháy nổ',
          hydroStrike ? 'Bao gồm rủi ro ngập nước / thủy kích' : 'Không gồm thủy kích',
          'Miễn phí cứu hộ cẩu kéo 70km toàn quốc',
          'Thay thế phụ tùng mới chính hãng 100%',
        ],
      };
    }

    if (calcType === 'homes') {
      let rate = homeType === 'apartment' ? 0.00035 : 0.0005;
      let base = Math.round(homeValue * 1000000 * rate);

      return {
        fee: Math.max(base, 500000),
        productName: `PTI Homes - ${homeType === 'apartment' ? 'Căn hộ chung cư' : 'Nhà phố / Biệt thự'}`,
        details: [
          'Bảo vệ kết cấu ngôi nhà & tài sản nội thất',
          'Rủi ro cháy, nổ, giông bão, ngập lụt',
          'Hỗ trợ chi phí dọn dẹp & nhà ở tạm thời',
          'Trách nhiệm pháp lý chủ nhà với bên thứ ba',
        ],
      };
    }

    // travel
    let dailyRate = 30000;
    if (travelScope === 'asia') dailyRate = 60000;
    if (travelScope === 'global') dailyRate = 95000;
    let base = dailyRate * travelDays;

    return {
      fee: Math.max(base, 150000),
      productName: `PTISOS Travel - ${travelScope === 'domestic' ? 'Trong nước' : travelScope === 'asia' ? 'Châu Á' : 'Toàn cầu'} (${travelDays} ngày)`,
      details: [
        'Chi phí y tế cấp cứu tại nước ngoài',
        'Bảo hiểm hủy / hoãn chuyến bay',
        'Hành lý thất lạc hoặc hư hỏng',
        'Cấp Giấy chứng nhận bảo hiểm chuẩn cấp Visa',
      ],
    };
  };

  const { fee, productName, details } = calculateFee();

  return (
    <section id="calculator" className="py-20 bg-gradient-to-b from-[#001B45] to-[#00377B] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#F7A968] uppercase bg-white/10 px-3.5 py-1 rounded-full border border-white/10">
            <Calculator className="w-3.5 h-3.5 text-[#F68632]" />
            Direct Quotation Tool
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
            Tính Phí Bảo Hiểm Nhanh
          </h2>
          <p className="text-blue-100/70 text-sm sm:text-base">
            Ước tính mức phí &amp; quyền lợi bảo vệ tức thì chỉ trong 10 giây.
          </p>
        </div>

        {/* Estimator Card Container */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl max-w-5xl mx-auto">
          
          {/* Product Type Selector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            <button
              onClick={() => setCalcType('health')}
              className={`p-4 rounded-2xl flex flex-col items-center gap-2 font-bold text-xs sm:text-sm border transition-all ${
                calcType === 'health'
                  ? 'bg-[#F68632] border-[#F68632] text-slate-950 shadow-lg scale-105'
                  : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
              }`}
            >
              <Shield className="w-6 h-6" />
              <span>Sức khỏe (Health)</span>
            </button>

            <button
              onClick={() => setCalcType('car')}
              className={`p-4 rounded-2xl flex flex-col items-center gap-2 font-bold text-xs sm:text-sm border transition-all ${
                calcType === 'car'
                  ? 'bg-[#F68632] border-[#F68632] text-slate-950 shadow-lg scale-105'
                  : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
              }`}
            >
              <Car className="w-6 h-6" />
              <span>Xe ô tô (PTISOS)</span>
            </button>

            <button
              onClick={() => setCalcType('homes')}
              className={`p-4 rounded-2xl flex flex-col items-center gap-2 font-bold text-xs sm:text-sm border transition-all ${
                calcType === 'homes'
                  ? 'bg-[#F68632] border-[#F68632] text-slate-950 shadow-lg scale-105'
                  : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
              }`}
            >
              <Home className="w-6 h-6" />
              <span>Nhà cửa (Homes)</span>
            </button>

            <button
              onClick={() => setCalcType('travel')}
              className={`p-4 rounded-2xl flex flex-col items-center gap-2 font-bold text-xs sm:text-sm border transition-all ${
                calcType === 'travel'
                  ? 'bg-[#F68632] border-[#F68632] text-slate-950 shadow-lg scale-105'
                  : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
              }`}
            >
              <Plane className="w-6 h-6" />
              <span>Du lịch (Travel)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Input Form Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Health Inputs */}
              {calcType === 'health' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-blue-200 uppercase tracking-wider mb-2">
                      Độ tuổi người tham gia
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: '18-35', label: '18 - 35 tuổi' },
                        { id: '36-50', label: '36 - 50 tuổi' },
                        { id: '51-65', label: '51 - 65 tuổi' },
                      ].map((grp) => (
                        <button
                          key={grp.id}
                          onClick={() => setAgeGroup(grp.id as any)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                            ageGroup === grp.id
                              ? 'bg-white text-[#001B45] font-bold border-white'
                              : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          {grp.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={outpatient}
                        onChange={(e) => setOutpatient(e.target.checked)}
                        className="w-5 h-5 accent-[#F28021] rounded"
                      />
                      <span className="text-sm font-medium">Bổ sung Quyền lợi Điều trị Ngoại Trú</span>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={dental}
                        onChange={(e) => setDental(e.target.checked)}
                        className="w-5 h-5 accent-[#F28021] rounded"
                      />
                      <span className="text-sm font-medium">Bổ sung Quyền lợi Chăm sóc Nha Khoa</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Car Inputs */}
              {calcType === 'car' && (
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-bold text-blue-200 uppercase tracking-wider">
                        Giá trị xe thị trường (VNĐ)
                      </label>
                      <span className="text-sm font-bold text-[#F7A968] font-mono">{carValue} Triệu VNĐ</span>
                    </div>
                    <input
                      type="range"
                      min={300}
                      max={3000}
                      step={50}
                      value={carValue}
                      onChange={(e) => setCarValue(Number(e.target.value))}
                      className="w-full accent-[#F28021]"
                    />
                    <div className="flex justify-between text-[11px] text-blue-200/60 mt-1">
                      <span>300 triệu</span>
                      <span>1.5 tỷ</span>
                      <span>3 tỷ</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-blue-200 uppercase tracking-wider mb-2">
                      Số chỗ ngồi
                    </label>
                    <select
                      value={carSeat}
                      onChange={(e) => setCarSeat(Number(e.target.value))}
                      className="w-full bg-slate-900/80 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-medium text-white focus:outline-none focus:border-[#F28021]"
                    >
                      <option value={4}>4 - 5 chỗ ngồi (Xe cá nhân/gia đình)</option>
                      <option value={7}>7 chỗ ngồi (SUV/MPV)</option>
                      <option value={16}>Xe bán tải hoặc từ 9-16 chỗ</option>
                    </select>
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer pt-2">
                    <input
                      type="checkbox"
                      checked={hydroStrike}
                      onChange={(e) => setHydroStrike(e.target.checked)}
                      className="w-5 h-5 accent-[#F28021] rounded"
                    />
                    <span className="text-sm font-medium">Bảo hiểm xe ngập nước / Thủy kích</span>
                  </label>
                </div>
              )}

              {/* Home Inputs */}
              {calcType === 'homes' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-blue-200 uppercase tracking-wider mb-2">
                      Loại hình nhà ở
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setHomeType('apartment')}
                        className={`py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all ${
                          homeType === 'apartment'
                            ? 'bg-white text-[#001B45] font-bold border-white'
                            : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        Căn hộ chung cư
                      </button>
                      <button
                        onClick={() => setHomeType('house')}
                        className={`py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all ${
                          homeType === 'house'
                            ? 'bg-white text-[#001B45] font-bold border-white'
                            : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        Nhà phố / Biệt thự
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-bold text-blue-200 uppercase tracking-wider">
                        Giá trị ước tính nhà &amp; Tài sản
                      </label>
                      <span className="text-sm font-bold text-[#F7A968] font-mono">{(homeValue / 1000).toFixed(1)} Tỷ VNĐ</span>
                    </div>
                    <input
                      type="range"
                      min={500}
                      max={10000}
                      step={250}
                      value={homeValue}
                      onChange={(e) => setHomeValue(Number(e.target.value))}
                      className="w-full accent-[#F28021]"
                    />
                  </div>
                </div>
              )}

              {/* Travel Inputs */}
              {calcType === 'travel' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-blue-200 uppercase tracking-wider mb-2">
                      Phạm vi chuyến đi
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'domestic', label: 'Trong nước' },
                        { id: 'asia', label: 'Châu Á' },
                        { id: 'global', label: 'Toàn cầu' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setTravelScope(item.id as any)}
                          className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all ${
                            travelScope === item.id
                              ? 'bg-white text-[#001B45] font-bold border-white'
                              : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-blue-200 uppercase tracking-wider mb-2">
                      Thời gian chuyến đi: <span className="text-[#F7A968] font-mono">{travelDays} ngày</span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={30}
                      value={travelDays}
                      onChange={(e) => setTravelDays(Number(e.target.value))}
                      className="w-full accent-[#F28021]"
                    />
                  </div>
                </div>
              )}

            </div>

            {/* Estimated Fee Result Right Column */}
            <div className="lg:col-span-5 bg-slate-900/90 border border-white/10 rounded-2xl p-6 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs text-blue-200/70 uppercase tracking-wider font-semibold block mb-1">
                  Mức phí bảo hiểm ước tính
                </span>
                <div className="font-serif-display text-3xl sm:text-4xl font-bold text-[#F7A968] my-1">
                  {fee.toLocaleString('vi-VN')} <span className="text-xs font-normal text-white/70">VNĐ/năm</span>
                </div>
                <p className="text-xs text-slate-300 font-medium">
                  {productName}
                </p>

                <div className="my-4 border-t border-white/10 pt-4 space-y-2">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block mb-2">
                    Quyền lợi nổi bật bao gồm:
                  </span>
                  {details.map((d, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onOpenConsultation(productName, fee)}
                className="w-full bg-[#F68632] hover:bg-[#e5721e] text-slate-950 font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 text-sm shadow-lg shadow-orange-500/20"
              >
                <span>Nhận Báo Giá Chi Tiết &amp; Đăng Ký</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
