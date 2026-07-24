export type ProductCategoryId = 'all' | 'health' | 'sos' | 'homes' | 'commercial';

export interface InsurancePackage {
  name: string;
  pricePerYear: number;
  coverageLimit: string;
  highlights: string[];
}

export interface InsuranceProduct {
  id: string;
  category: ProductCategoryId;
  name: string;
  tagline: string;
  description: string;
  iconType: 'health' | 'homes' | 'car' | 'commercial' | 'travel';
  badge: string;
  tier: 'health' | 'wealth' | 'growth';
  features: string[];
  packages: InsurancePackage[];
  popular?: boolean;
}

export interface Hospital {
  id: string;
  name: string;
  province: string;
  district: string;
  address: string;
  phone: string;
  type: 'Bệnh viện công' | 'Bệnh viện tư nhân' | 'Phòng khám quốc tế';
  guaranteeType: 'Nội trú & Ngoại trú' | 'Chỉ Nội trú';
}

export interface Garage {
  id: string;
  name: string;
  province: string;
  district: string;
  address: string;
  phone: string;
  brandFocus: string;
}

export interface ContractInfo {
  contractNo: string;
  customerName: string;
  phone: string;
  productName: string;
  startDate: string;
  endDate: string;
  status: 'Đang hiệu lực' | 'Sắp hết hạn' | 'Hết hiệu lực';
  insuredSum: string;
}

export interface ConsultationFormData {
  fullName: string;
  phone: string;
  email: string;
  province: string;
  interestedProduct: string;
  notes: string;
}
