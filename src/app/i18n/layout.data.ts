import { Lang } from '../core/services/language.service';

export interface NavItem {
  label: string;
  slug: string;
  exact?: boolean;
}

export interface LayoutContent {
  nav: NavItem[];
  contactCta: string;
  footerDesc: string;
  companyHeading: string;
  servicesHeading: string;
  servicesLinks: { label: string; fragment: string }[];
  contactHeading: string;
  address: string;
  whatsappLabel: string;
  facebookLabel: string;
  facebookAria: string;
  whatsappFabLabel: string;
  whatsappFabTitle: string;
  copyright: string;
  developedByPrefix: string;
}

export const LAYOUT_CONTENT: Record<Lang, LayoutContent> = {
  en: {
    nav: [
      { label: 'Home', slug: '', exact: true },
      { label: 'About', slug: 'about' },
      { label: 'Services', slug: 'services' },
      { label: 'Quality & Standards', slug: 'quality-standards' },
      { label: 'Contact', slug: 'contact' },
    ],
    contactCta: 'Contact Us',
    footerDesc:
      'WINSCO (Worthy Inspection Company) is an independent oilfield inspection and services company based in Tripoli, Libya.',
    companyHeading: 'Company',
    servicesHeading: 'Services',
    servicesLinks: [
      { label: 'Non-Destructive Testing (NDT)', fragment: 'ndt' },
      { label: 'Reception & Construction Monitoring', fragment: 'recept' },
      { label: 'Integrity & Inspection Engineering', fragment: 'integ' },
      { label: 'Laboratory Testing', fragment: 'lab' },
      { label: 'Third Party Mill Surveillance', fragment: 'mill' },
    ],
    contactHeading: 'Contact',
    address: 'Gargaresh Road, km 7, Tripoli, Libya',
    whatsappLabel: 'WhatsApp',
    facebookLabel: 'Facebook',
    facebookAria: 'Facebook: WINSCO official page',
    whatsappFabLabel: 'Chat with WINSCO on WhatsApp',
    whatsappFabTitle: 'WhatsApp (+218 91 500 6777)',
    copyright: 'WINSCO (Worthy Inspection Company). All rights reserved.',
    developedByPrefix: 'Developed by',
  },
  ar: {
    nav: [
      { label: 'الرئيسية', slug: '', exact: true },
      { label: 'من نحن', slug: 'about' },
      { label: 'خدماتنا', slug: 'services' },
      { label: 'الجودة والمعايير', slug: 'quality-standards' },
      { label: 'اتصل بنا', slug: 'contact' },
    ],
    contactCta: 'اتصل بنا',
    footerDesc:
      'وينسكو (Worthy Inspection Company) شركة مستقلة لخدمات فحص حقول النفط والخدمات النفطية، مقرها طرابلس، ليبيا.',
    companyHeading: 'الشركة',
    servicesHeading: 'الخدمات',
    servicesLinks: [
      { label: 'Non-Destructive Testing (NDT)', fragment: 'ndt' },
      { label: 'Reception & Construction Monitoring', fragment: 'recept' },
      { label: 'Integrity & Inspection Engineering', fragment: 'integ' },
      { label: 'Laboratory Testing', fragment: 'lab' },
      { label: 'Third Party Mill Surveillance', fragment: 'mill' },
    ],
    contactHeading: 'التواصل',
    address: 'طريق قرقارش، الكيلومتر 7، طرابلس، ليبيا',
    whatsappLabel: 'واتساب',
    facebookLabel: 'فيسبوك',
    facebookAria: 'فيسبوك: صفحة وينسكو الرسمية',
    whatsappFabLabel: 'تواصل مع وينسكو عبر واتساب',
    whatsappFabTitle: 'واتساب (\u2066+218 91 500 6777\u2069)',
    copyright: 'وينسكو (شركة التفتيش الجديرة). جميع الحقوق محفوظة.',
    developedByPrefix: 'تطوير',
  },
};
