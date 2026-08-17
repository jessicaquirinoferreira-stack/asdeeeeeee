export interface SellerInfo {
  name: string;
  fullName: string;
  title: string;
  phoneRaw: string;
  phoneDisplay: string;
  whatsappUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  defaultMessage: string;
}

export const SELLER_DATA: SellerInfo = {
  name: "Carlos Lenz",
  fullName: "Carlos Antônio Lenz",
  title: "Licenciado Oficial iGreen Energy",
  phoneRaw: "5567998231011",
  phoneDisplay: "(67) 99823-1011",
  whatsappUrl: "https://wa.me/5567998231011",
  instagramHandle: "@carlos_igreen.lenz",
  instagramUrl: "https://www.instagram.com/carlos_igreen.lenz",
  defaultMessage: "Olá Carlos! Vi seu site e quero garantir meu desconto e conhecer as soluções iGreen.",
};

export function getWhatsAppLink(customMessage?: string): string {
  const message = customMessage || SELLER_DATA.defaultMessage;
  return `https://wa.me/${SELLER_DATA.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export type CustomerCategory = 'residencia' | 'comercio' | 'empresa';

export interface CategoryInfo {
  id: CustomerCategory;
  title: string;
  tag: string;
  discountRate: number; // e.g. 0.15 for 15%
  maxDiscountLabel: string;
  description: string;
  recommendedFor: string[];
  averageBillExample: number;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight?: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  badge: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  tag: string;
}

export interface TelecomPlan {
  id: string;
  name: string;
  totalGb: string;
  baseGb: string;
  portabilityBonusGb: string;
  priceWithPortability: string;
  priceWithoutPortability: string;
  features: string[];
  badge?: string;
  isPopular?: boolean;
}

export interface CoverageRegion {
  uf: string;
  stateName: string;
  distributors: string[];
  status: 'Ativo' | 'Em Expansão';
}

export interface InsuranceFeature {
  title: string;
  description: string;
  iconName: string;
}

export interface LicenseePerk {
  title: string;
  description: string;
  iconName: string;
}
