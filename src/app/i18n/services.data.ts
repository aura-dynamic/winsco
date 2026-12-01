import { Lang } from '../core/services/language.service';
import { HOME_CONTENT, HomeContent } from './home.data';

export interface ServiceDetailItem {
  id: string;
  num: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ServicesContent {
  seo: { title: string; description: string };
  hero: {
    homeLabel: string;
    currentLabel: string;
    title: string;
    lede: string;
  };
  eyebrow: string;
  enquireLabel: string;
  items: ServiceDetailItem[];
  cta: HomeContent['cta'];
}

export const SERVICES_CONTENT: Record<Lang, ServicesContent> = {
  en: {
    seo: {
      title: 'Services | WINSCO Independent Inspection & Oilfield Services',
      description: 'Ten specialized technical service categories for the oil and gas industry.',
    },
    hero: {
      homeLabel: 'Home',
      currentLabel: 'Services',
      title: 'Our Services',
      lede: 'Ten specialized technical service categories for the oil and gas industry.',
    },
    eyebrow: 'Field-support services',
    enquireLabel: 'Enquire',
    items: [
      {
        id: 'ndt',
        num: '01',
        title: 'Non-Destructive Testing (NDT)',
        description:
          'Non-destructive testing of equipment and components, using qualified NDT personnel certified per ASNT-NDT Levels I, II and III.',
        tags: [],
      },
      {
        id: 'recept',
        num: '02',
        title: 'Reception & Construction Monitoring',
        description:
          'Reception control and construction monitoring to verify materials, equipment and workmanship against project requirements.',
        tags: [],
      },
      {
        id: 'integ',
        num: '03',
        title: 'Integrity & Inspection Engineering',
        description:
          'Integrity and inspection engineering support for oilfield assets throughout their operational life.',
        tags: [],
      },
      {
        id: 'lab',
        num: '04',
        title: 'Laboratory Testing',
        description:
          'Laboratory testing services supporting material verification and quality control.',
        tags: [],
      },
      {
        id: 'mill',
        num: '05',
        title: 'Third Party Mill Surveillance',
        description:
          'Third-party surveillance at pipe mills to witness production and verify compliance with specified requirements.',
        tags: [],
      },
      {
        id: 'rig',
        num: '06',
        title: 'Rig Component Inspection Services',
        description:
          'Inspection services for rig components, including lifting and rig equipment.',
        tags: [],
      },
      {
        id: 'drill',
        num: '07',
        title: 'Drilling & Completion Equipment Inspection',
        description:
          'Inspection of drilling and completion equipment in accordance with API RP 7G, DS-1 and NS-2.',
        tags: ['API RP 7G', 'DS-1', 'NS-2'],
      },
      {
        id: 'octg',
        num: '08',
        title: 'Tubing & Casing Inspection (OCTG)',
        description:
          'Inspection of tubing and casing (OCTG) in accordance with API 5CT.',
        tags: ['API 5CT'],
      },
      {
        id: 'hoist',
        num: '09',
        title: 'Handling & Hoisting Equipment',
        description:
          'Inspection of handling and hoisting equipment in accordance with API 8A, 8B, 8C, 7K, 7L and OEM standards.',
        tags: ['API 8A · 8B · 8C · 7K · 7L', 'OEM'],
      },
      {
        id: 'calib',
        num: '10',
        title: 'Calibration & Verification of Measuring and Control Instruments',
        description: 'Calibration and verification of measuring and control instruments.',
        tags: [],
      },
    ],
    cta: HOME_CONTENT.en.cta,
  },
  ar: {
    seo: {
      title: 'خدماتنا | وينسكو لخدمات الفحص المستقل وحقول النفط',
      description: 'عشر فئات متخصصة من الخدمات الفنية لصناعة النفط والغاز.',
    },
    hero: {
      homeLabel: 'الرئيسية',
      currentLabel: 'خدماتنا',
      title: 'خدماتنا',
      lede: 'عشر فئات متخصصة من الخدمات الفنية لصناعة النفط والغاز.',
    },
    eyebrow: 'خدمات الدعم الميداني',
    enquireLabel: 'استفسر',
    items: [
      {
        id: 'ndt',
        num: '01',
        title: 'Non-Destructive Testing (NDT)',
        description:
          'الفحص غير الإتلافي للمعدات والمكونات، بكوادر NDT مؤهلة ومعتمدة وفق مستويات ASNT-NDT الأول والثاني والثالث.',
        tags: [],
      },
      {
        id: 'recept',
        num: '02',
        title: 'Reception & Construction Monitoring',
        description:
          'مراقبة الاستلام وأعمال البناء للتحقق من المواد والمعدات وجودة التنفيذ وفق متطلبات المشروع.',
        tags: [],
      },
      {
        id: 'integ',
        num: '03',
        title: 'Integrity & Inspection Engineering',
        description:
          'دعم هندسي في مجالي السلامة والتفتيش لأصول حقول النفط طوال عمرها التشغيلي.',
        tags: [],
      },
      {
        id: 'lab',
        num: '04',
        title: 'Laboratory Testing',
        description: 'خدمات الاختبارات المخبرية الداعمة للتحقق من المواد ومراقبة الجودة.',
        tags: [],
      },
      {
        id: 'mill',
        num: '05',
        title: 'Third Party Mill Surveillance',
        description:
          'المراقبة طرف ثالث في مصانع الأنابيب لمتابعة الإنتاج والتحقق من مطابقة المتطلبات المحددة.',
        tags: [],
      },
      {
        id: 'rig',
        num: '06',
        title: 'Rig Component Inspection Services',
        description: 'خدمات فحص مكونات أجهزة الحفر، بما في ذلك معدات الرفع وأجهزة الحفر.',
        tags: [],
      },
      {
        id: 'drill',
        num: '07',
        title: 'Drilling & Completion Equipment Inspection',
        description: 'فحص معدات الحفر والإكمال وفقًا لمواصفات API RP 7G و DS-1 و NS-2.',
        tags: ['API RP 7G', 'DS-1', 'NS-2'],
      },
      {
        id: 'octg',
        num: '08',
        title: 'Tubing & Casing Inspection (OCTG)',
        description: 'فحص أنابيب الإنتاج والتغليف (OCTG) وفقًا لمواصفة API 5CT.',
        tags: ['API 5CT'],
      },
      {
        id: 'hoist',
        num: '09',
        title: 'Handling & Hoisting Equipment',
        description: 'فحص معدات المناولة والرفع وفقًا لمواصفات API 8A و8B و8C و7K و7L ومعايير OEM.',
        tags: ['API 8A · 8B · 8C · 7K · 7L', 'OEM'],
      },
      {
        id: 'calib',
        num: '10',
        title: 'Calibration & Verification of Measuring and Control Instruments',
        description: 'معايرة أدوات القياس والتحكم والتحقق منها.',
        tags: [],
      },
    ],
    cta: HOME_CONTENT.ar.cta,
  },
};
