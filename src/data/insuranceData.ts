import { InsuranceProduct, Hospital, Garage, ContractInfo } from '../types';

export const PRODUCTS_DATA: InsuranceProduct[] = [
  {
    id: 'pti-health',
    category: 'health',
    name: 'PTI Health',
    tagline: 'Bảo hiểm Sức khỏe Toàn diện & Bảo lãnh Y tế Direct',
    description: 'Chi phí y tế tăng 15–20%/năm, PTI Health bảo lãnh viện phí trực tiếp tại hơn 300+ bệnh viện uy tín trên toàn quốc — không cần ứng tiền trước.',
    iconType: 'health',
    badge: 'Tầng Nền · Health',
    tier: 'health',
    popular: true,
    features: [
      'Bảo lãnh viện phí trực tiếp 24/7 không ứng tiền mặt',
      'Chi trả chi phí y tế do tai nạn, ốm đau, thai sản, nha khoa',
      'Mức trách nhiệm bảo vệ lên đến 500.000.000 VNĐ/năm',
      'Thủ tục bồi thường online siêu tốc qua ứng dụng trong 15 phút'
    ],
    packages: [
      {
        name: 'Gói Đồng (Basic)',
        pricePerYear: 1800000,
        coverageLimit: '100.000.000 VNĐ/năm',
        highlights: ['Nội trú do bệnh/tai nạn', 'Phẫu thuật tối đa 50 triệu', 'Hỗ trợ cấp cứu 24/7']
      },
      {
        name: 'Gói Bạc (Silver)',
        pricePerYear: 3200000,
        coverageLimit: '250.000.000 VNĐ/năm',
        highlights: ['Bao gồm Nội trú & Ngoại trú', 'Chi trả nha khoa cơ bản', 'Bảo lãnh tại Bệnh viện tư nhân quốc tế']
      },
      {
        name: 'Gói Vàng (Gold)',
        pricePerYear: 5800000,
        coverageLimit: '500.000.000 VNĐ/năm',
        highlights: ['Hạn mức cao nhất', 'Mở rộng bảo vệ Thai sản & Nha khoa cao cấp', 'Phòng giường dịch vụ VIP']
      }
    ]
  },
  {
    id: 'pti-homes',
    category: 'homes',
    name: 'PTI Homes',
    tagline: 'Bảo vệ Ngôi nhà & Mái ấm Tư nhân',
    description: 'Bảo vệ toàn diện ngôi nhà bạn gây dựng — từ khung ngôi nhà, tài sản nội thất bên trong đến trách nhiệm dân sự đối với hàng xóm.',
    iconType: 'homes',
    badge: 'Tầng Giữa · Wealth',
    tier: 'wealth',
    features: [
      'Bồi thường thiệt hại do cháy, nổ, giông bão, ngập lụt, rò rỉ nước',
      'Bảo vệ tài sản bên trong: thiết bị điện tử, đồ gỗ, đồ dùng giá trị',
      'Hỗ trợ chi phí dọn dẹp hiện trường và chi phí thuê nhà ở tạm thời',
      'Bảo vệ trách nhiệm pháp lý chủ nhà với bên thứ ba'
    ],
    packages: [
      {
        name: 'Nhà Căn Hộ Chung Cư',
        pricePerYear: 650000,
        coverageLimit: '1.000.000.000 VNĐ',
        highlights: ['Bảo vệ khung nhà & tài sản', 'Chi trả sự cố rò rỉ nước hỏng hóc', 'Thủ tục đơn giản không cần kê khai chi tiết']
      },
      {
        name: 'Nhà Phố / Biệt Thự',
        pricePerYear: 1500000,
        coverageLimit: '3.000.000.000 VNĐ',
        highlights: ['Bảo vệ trọn gói công trình & kiến trúc', 'Tặng kèm gói trách nhiệm công cộng', 'Đánh giá bồi thường nhanh trong 24h']
      }
    ]
  },
  {
    id: 'pti-sos-car',
    category: 'sos',
    name: 'PTISOS – Bảo Hiểm Xe Cơ Giới',
    tagline: 'Cứu Hộ 24/7 & Bảo Hiểm Vật Tư Xe Ô Tô - Xe Máy',
    description: 'Bảo vệ trọn vẹn mọi hành trình — cứu hộ miễn phí 24/7, bồi thường tổn thất thân vỏ, ngập nước (thủy kích) và mất cắp phụ tùng.',
    iconType: 'car',
    badge: 'Tầng Nền · Health',
    tier: 'health',
    popular: true,
    features: [
      'Tổng đài cứu hộ giao thông 1900 545475 phục vụ 24/7 toàn quốc',
      'Liên kết mạng lưới 500+ gara chính hãng uy tín toàn quốc',
      'Sửa chữa thay thế phụ tùng mới chính hãng 100%, không trừ khấu hao',
      'Bảo hiểm rủi ro thủy kích (ngập nước) & mất cắp bộ phận'
    ],
    packages: [
      {
        name: 'Bảo Hiểm Bắt Buộc TNDS',
        pricePerYear: 480000,
        coverageLimit: '150.000.000 VNĐ/vụ',
        highlights: ['Thủ tục cấp đơn điện tử cấp tốc trong 30 giây', 'Theo quy định Bộ Tài Chính']
      },
      {
        name: 'Vật Thể Xe Ô Tôn Toàn Diện',
        pricePerYear: 6800000,
        coverageLimit: '100% Giá trị xe',
        highlights: ['Thân vỏ, động cơ, ngập nước', 'Miễn phí cứu hộ cẩu kéo 70km', 'Thay thế phụ tùng mới không khấu hao']
      }
    ]
  },
  {
    id: 'pti-sos-travel',
    category: 'sos',
    name: 'PTISOS – Travel',
    tagline: 'Bảo Hiểm Du Lịch Trong Nước & Quốc Tế',
    description: 'An tâm khám phá thế giới với tấm lá chắn y tế quốc tế, chi trả hủy chuyến bay, thất lạc hành lý và hỗ trợ khẩn cấp toàn cầu.',
    iconType: 'travel',
    badge: 'Tầng Giữa · Wealth',
    tier: 'wealth',
    features: [
      'Thỏa mãn chuẩn yêu cầu Visa Châu Âu (Schengen), Mỹ, Nhật Bản, Hàn Quốc',
      'Chi trả chi phí y tế điều trị tại nước ngoài lên tới 2.500.000.000 VNĐ',
      'Bồi thường hành lý thất lạc, chậm chuyến bay, mất hộ chiếu',
      'Dịch vụ cấp cứu hàng không khẩn cấp ISOS toàn cầu'
    ],
    packages: [
      {
        name: 'Du Lịch Trong Nước',
        pricePerYear: 120000,
        coverageLimit: '100.000.000 VNĐ/chuyến',
        highlights: ['Bảo vệ tai nạn cá nhân', 'Chi phí y tế khẩn cấp', 'Phù hợp cá nhân & đoàn tour']
      },
      {
        name: 'Quốc Tế Toàn Cầu (Toàn thế giới)',
        pricePerYear: 450000,
        coverageLimit: '2.500.000.000 VNĐ',
        highlights: ['Đạt chuẩn cấp Visa Schengen/Mỹ', 'Hỗ trợ ISOS hotline quốc tế', 'Mất hành lý & bồi thường hoãn chuyến']
      }
    ]
  },
  {
    id: 'pti-commercial',
    category: 'commercial',
    name: 'PTI Commercial',
    tagline: 'Giải Pháp Quản Trị Rủi Ro Doanh Nghiệp',
    description: 'Bảo vệ tài sản nhà xưởng, máy móc thiết bị, hàng hóa vận chuyển và rủi ro gián đoạn kinh doanh cho các doanh nghiệp Việt Nam.',
    iconType: 'commercial',
    badge: 'Đỉnh Tháp · Growth',
    tier: 'growth',
    features: [
      'Bảo hiểm mọi rủi ro tài sản, cháy nổ bắt buộc nhà xưởng & văn phòng',
      'Bảo hiểm hàng hóa vận chuyển nội địa & xuất nhập khẩu đường biển/hàng không',
      'Bảo hiểm trách nhiệm sản phẩm & trách nhiệm công cộng doanh nghiệp',
      'Tư vấn sơ tán & hỗ trợ quản trị rủi ro chuyên sâu từ chuyên gia PTI'
    ],
    packages: [
      {
        name: 'Gói Doanh Nghiệp SME',
        pricePerYear: 4500000,
        coverageLimit: 'Thỏa thuận theo giá trị tài sản',
        highlights: ['Cháy nổ bắt buộc', 'Mọi rủi ro tài sản văn phòng', 'Chi phí tư vấn rủi ro miễn phí']
      },
      {
        name: 'Gói Tập Đoàn & Nhà Xưởng',
        pricePerYear: 15000000,
        coverageLimit: 'Thỏa thuận quy mô lớn',
        highlights: ['Bảo hiểm gián đoạn kinh doanh', 'Bảo hiểm máy móc thiết bị', 'Hỗ trợ khảo sát trực tiếp 24/7']
      }
    ]
  }
];

export const HOSPITALS_DATA: Hospital[] = [
  {
    id: 'h1',
    name: 'Bệnh viện Đa khoa Quốc tế Vinmec Times City',
    province: 'Hà Nội',
    district: 'Hai Bà Trưng',
    address: '458 Minh Khai, Vĩnh Tuy, Hai Bà Trưng, Hà Nội',
    phone: '024 3974 3556',
    type: 'Phòng khám quốc tế',
    guaranteeType: 'Nội trú & Ngoại trú'
  },
  {
    id: 'h2',
    name: 'Bệnh viện Hữu nghị Việt Đức',
    province: 'Hà Nội',
    district: 'Hoàn Kiếm',
    address: '40 Tràng Thi, Hoàn Kiếm, Hà Nội',
    phone: '024 3825 3531',
    type: 'Bệnh viện công',
    guaranteeType: 'Nội trú & Ngoại trú'
  },
  {
    id: 'h3',
    name: 'Bệnh viện Đa khoa Hồng Ngọc - Phúc Trường Minh',
    province: 'Hà Nội',
    district: 'Nam Từ Liêm',
    address: 'Số 8 Châu Văn Liêm, Phú Đô, Nam Từ Liêm, Hà Nội',
    phone: '024 3927 5568',
    type: 'Bệnh viện tư nhân',
    guaranteeType: 'Nội trú & Ngoại trú'
  },
  {
    id: 'h4',
    name: 'Bệnh viện Chợ Rẫy',
    province: 'TP. Hồ Chí Minh',
    district: 'Quận 5',
    address: '201B Nguyễn Chí Thanh, Phường 12, Quận 5, TP.HCM',
    phone: '028 3855 4137',
    type: 'Bệnh viện công',
    guaranteeType: 'Chỉ Nội trú'
  },
  {
    id: 'h5',
    name: 'Bệnh viện Pháp Việt (FV Hospital)',
    province: 'TP. Hồ Chí Minh',
    district: 'Quận 7',
    address: '6 Nguyễn Lương Bằng, Tân Phú, Quận 7, TP.HCM',
    phone: '028 5411 3333',
    type: 'Phòng khám quốc tế',
    guaranteeType: 'Nội trú & Ngoại trú'
  },
  {
    id: 'h6',
    name: 'Bệnh viện Hoàn Mỹ Đà Nẵng',
    province: 'Đà Nẵng',
    district: 'Thanh Khê',
    address: '291 Nguyễn Văn Linh, Thạc Gián, Thanh Khê, Đà Nẵng',
    phone: '0236 3650 676',
    type: 'Bệnh viện tư nhân',
    guaranteeType: 'Nội trú & Ngoại trú'
  },
  {
    id: 'h7',
    name: 'Bệnh viện Quốc tế Hoàn Mỹ Cần Thơ',
    province: 'Cần Thơ',
    district: 'Cái Răng',
    address: 'Lô 20 Quang Trung, Phú Thứ, Cái Răng, Cần Thơ',
    phone: '0292 3917 901',
    type: 'Bệnh viện tư nhân',
    guaranteeType: 'Nội trú & Ngoại trú'
  }
];

export const GARAGES_DATA: Garage[] = [
  {
    id: 'g1',
    name: 'Toyota Mỹ Đình - Xưởng Cứu Hộ & Sửa Chữa Liên Kết PTI',
    province: 'Hà Nội',
    district: 'Nam Từ Liêm',
    address: '15 Phạm Hùng, Mỹ Đình, Nam Từ Liêm, Hà Nội',
    phone: '090 340 9999',
    brandFocus: 'Toyota, Lexus & Tất cả các dòng ô tô'
  },
  {
    id: 'g2',
    name: 'Gara Ô tô Bách Khoa Auto',
    province: 'Hà Nội',
    district: 'Hai Bà Trưng',
    address: 'Số 1 Trần Đại Nghĩa, Bách Khoa, Hai Bà Trưng, Hà Nội',
    phone: '091 234 5678',
    brandFocus: 'Mercedes, BMW, Audi, Hyundai, Kia'
  },
  {
    id: 'g3',
    name: 'Trung Tâm Cứu Hộ & Sửa Chữa Ô Tô Sài Gòn Auto Care',
    province: 'TP. Hồ Chí Minh',
    district: 'Quận 2',
    address: '88 Song Hành, An Phú, Quận 2, TP.HCM',
    phone: '098 765 4321',
    brandFocus: 'Đa dòng xe - Chuyên đồng sơn & Thủy kích'
  },
  {
    id: 'g4',
    name: 'Gara Ô tô Chevrolet Đà Nẵng',
    province: 'Đà Nẵng',
    district: 'Cẩm Lệ',
    address: '843 Trường Chinh, Hòa Phát, Cẩm Lệ, Đà Nẵng',
    phone: '0236 3788 888',
    brandFocus: 'Ford, Chevrolet, Mazda, Honda'
  }
];

export const MOCK_CONTRACTS: Record<string, ContractInfo> = {
  '0912345678': {
    contractNo: 'PTI-CARE-2026-88912',
    customerName: 'Nguyễn Văn An',
    phone: '0912345678',
    productName: 'PTI Health - Gói Vàng',
    startDate: '10/01/2026',
    endDate: '10/01/2027',
    status: 'Đang hiệu lực',
    insuredSum: '500.000.000 VNĐ'
  },
  '0987654321': {
    contractNo: 'PTI-SOS-2025-44102',
    customerName: 'Trần Thị Mai',
    phone: '0987654321',
    productName: 'PTISOS – Bảo hiểm Thân vỏ Ô tô',
    startDate: '15/08/2025',
    endDate: '15/08/2026',
    status: 'Sắp hết hạn',
    insuredSum: '750.000.000 VNĐ'
  }
};
