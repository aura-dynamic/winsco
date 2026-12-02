import { Lang } from '../core/services/language.service';
import { HOME_CONTENT, HomeContent } from './home.data';

export interface QualityContent {
  seo: { title: string; description: string };
  hero: {
    homeLabel: string;
    currentLabel: string;
    title: string;
    lede: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    imgSrc: string;
    imgAlt: string;
    captionTitle: string;
    captionSub: string;
  };
  standards: {
    eyebrow: string;
    title: string;
    lede: string;
    colCode: string;
    colContext: string;
    rows: { code: string; name: string; ctx: string }[];
    note: string;
  };
  credentials: {
    eyebrow: string;
    title: string;
    lede: string;
    items: { num: string; label: string; prefix: string; strong: string; suffix?: string }[];
  };
  cta: HomeContent['cta'];
}

const AUTHORITATIVE_STANDARDS = {
  en: {
    eyebrow: 'Quality & Standards',
    title: 'Recognized Technical Standards',
    lede: 'Our inspection activities reference internationally recognized standards and specifications.',
    colCode: 'Referenced Standard',
    colContext: 'Application Context',
    rows: [
      {
        code: 'ASNT-NDT L1 / L2 / L3',
        name: 'ASNT-NDT Levels I, II & III',
        ctx: 'Personnel qualification & certification phases',
      },
      { code: 'API', name: 'API Specifications', ctx: 'Inspection in accordance with API specifications' },
      { code: 'API RP 7G', name: 'API RP 7G', ctx: 'Drilling & completion equipment inspection' },
      { code: 'API DS-1', name: 'API DS-1', ctx: 'Drilling equipment inspection' },
      { code: 'API NS-2', name: 'API NS-2', ctx: 'Inspection of drilling tubulars' },
      { code: 'API 5CT', name: 'API 5CT', ctx: 'Tubing & casing (OCTG) inspection' },
      {
        code: 'API 8A/8B/8C/7K/7L',
        name: 'API 8A · 8B · 8C · 7K · 7L',
        ctx: 'Handling & hoisting equipment',
      },
      {
        code: 'OEM',
        name: 'OEM Standards',
        ctx: 'Handling & hoisting equipment: original equipment manufacturer requirements',
      },
    ],
    note: 'Standards are referenced in the context of the services shown. WINSCO personnel qualification is certified by a third-party certifying company.',
  },
  ar: {
    eyebrow: 'الجودة والمعايير',
    title: 'معايير فنية معتمدة',
    lede: 'تستند أنشطة التفتيش لدينا إلى معايير ومواصفات معترف بها دوليًا.',
    colCode: 'المعيار المرجعي',
    colContext: 'سياق التطبيق',
    rows: [
      {
        code: 'ASNT-NDT L1 / L2 / L3',
        name: 'ASNT-NDT Levels I, II & III',
        ctx: 'Personnel qualification & certification phases',
      },
      { code: 'API', name: 'API Specifications', ctx: 'Inspection in accordance with API specifications' },
      { code: 'API RP 7G', name: 'API RP 7G', ctx: 'Drilling & completion equipment inspection' },
      { code: 'API DS-1', name: 'API DS-1', ctx: 'Drilling equipment inspection' },
      { code: 'API NS-2', name: 'API NS-2', ctx: 'Inspection of drilling tubulars' },
      { code: 'API 5CT', name: 'API 5CT', ctx: 'Tubing & casing (OCTG) inspection' },
      {
        code: 'API 8A/8B/8C/7K/7L',
        name: 'API 8A · 8B · 8C · 7K · 7L',
        ctx: 'Handling & hoisting equipment',
      },
      {
        code: 'OEM',
        name: 'OEM Standards',
        ctx: 'Handling & hoisting equipment: original equipment manufacturer requirements',
      },
    ],
    note: 'تُذكر المعايير في سياق الخدمات المعروضة. تأهيل كوادر وينسكو معتمد من جهة اعتماد طرف ثالث.',
  },
};

const AUTHORITATIVE_CREDENTIALS = {
  en: {
    eyebrow: 'Experience & Expertise',
    title: 'Qualified People. Proven Practice.',
    lede: 'The strength of WINSCO lies in the experience and qualification of its inspection professionals.',
    items: [
      {
        num: '01',
        label: 'Staff Experience',
        prefix: 'Between ',
        strong: '15 and 25 years',
        suffix: ' of inspection experience',
      },
      {
        num: '02',
        label: 'Personnel Certification',
        prefix: 'Qualified & certified in all phases of inspection per ',
        strong: 'ASNT-NDT Level I, II & III',
      },
      {
        num: '03',
        label: 'API Specifications',
        prefix: 'Inspection performed ',
        strong: 'in accordance with API specifications',
      },
      {
        num: '04',
        label: 'Drilling Equipment',
        prefix: 'Qualified to perform inspection per ',
        strong: 'API DS-1 & NS-2',
      },
      {
        num: '05',
        label: 'Independence',
        prefix: 'A totally independent inspection & testing company, ',
        strong: 'without conflict of interest',
      },
      {
        num: '06',
        label: 'Availability',
        prefix: 'High-quality service, ',
        strong: '24 hours of every day',
        suffix: ', with modern technical equipment',
      },
    ],
  },
  ar: {
    eyebrow: 'الخبرة والكفاءة',
    title: 'كوادر مؤهلة. ممارسة مجرّبة.',
    lede: 'تكمن قوة وينسكو في خبرة مفتشيها ومؤهلاتهم المهنية.',
    items: [
      {
        num: '01',
        label: 'خبرة الفريق',
        prefix: 'خبرة في التفتيش تتراوح بين ',
        strong: '15 و25 عامًا',
      },
      {
        num: '02',
        label: 'اعتماد الكوادر',
        prefix: 'مؤهلون ومعتمدون في جميع مراحل التفتيش وفق ',
        strong: 'مستويات ASNT-NDT I وII وIII',
      },
      {
        num: '03',
        label: 'مواصفات API',
        prefix: 'يتم إجراء التفتيش ',
        strong: 'وفقًا لمواصفات API',
      },
      {
        num: '04',
        label: 'معدات الحفر',
        prefix: 'مؤهلون لإجراء التفتيش وفق ',
        strong: 'API DS-1 و NS-2',
      },
      {
        num: '05',
        label: 'الاستقلالية',
        prefix: 'شركة فحص واختبار مستقلة تمامًا، ',
        strong: 'دون تضارب في المصالح',
      },
      {
        num: '06',
        label: 'الجاهزية',
        prefix: 'خدمة عالية الجودة، ',
        strong: 'على مدار 24 ساعة',
        suffix: '، بأحدث المعدات التقنية',
      },
    ],
  },
};

export const QUALITY_CONTENT: Record<Lang, QualityContent> = {
  en: {
    seo: {
      title: 'Quality & Standards | WINSCO Independent Inspection & Oilfield Services',
      description: 'The standards and qualification frameworks that govern our inspection work.',
    },
    hero: {
      homeLabel: 'Home',
      currentLabel: 'Quality & Standards',
      title: 'Quality & Standards',
      lede: 'The standards and qualification frameworks that govern our inspection work.',
    },
    intro: {
      eyebrow: 'Quality & Standards',
      title: 'Recognized Technical Standards',
      paragraphs: [
        'Quality at WINSCO is anchored in the qualification of its people and the standards its inspections reference. Our inspection staff has between 15 and 25 years of experience and is qualified and certified by a third-party certifying company in all phases of inspection.',
        'WINSCO is qualified to perform inspection in accordance with API DS-1 and NS-2, and applies the standards below in the service contexts indicated.',
      ],
      imgSrc: 'assets/images/octg-threads.webp',
      imgAlt: 'OCTG tubing and casing threads',
      captionTitle: 'API 5CT',
      captionSub: 'Inspection of tubing and casing (OCTG) in accordance with API 5CT.',
    },
    standards: AUTHORITATIVE_STANDARDS.en,
    credentials: AUTHORITATIVE_CREDENTIALS.en,
    cta: HOME_CONTENT.en.cta,
  },
  ar: {
    seo: {
      title: 'الجودة والمعايير | وينسكو لخدمات الفحص المستقل وحقول النفط',
      description: 'المعايير وأطر التأهيل التي تحكم أعمال التفتيش لدينا.',
    },
    hero: {
      homeLabel: 'الرئيسية',
      currentLabel: 'الجودة والمعايير',
      title: 'الجودة والمعايير',
      lede: 'المعايير وأطر التأهيل التي تحكم أعمال التفتيش لدينا.',
    },
    intro: {
      eyebrow: 'الجودة والمعايير',
      title: 'معايير فنية معتمدة',
      paragraphs: [
        'تتجذر الجودة في وينسكو في تأهيل كوادرها والمعايير التي تستند إليها أعمال التفتيش. يتمتع فريق التفتيش بخبرة تتراوح بين 15 و25 عامًا وهو مؤهل ومعتمد من جهة طرف ثالث في جميع مراحل التفتيش.',
        'وينسكو مؤهلة لإجراء التفتيش وفقًا لمواصفتي API DS-1 و NS-2، وتطبق المعايير أدناه في سياقات الخدمات المشار إليها.',
      ],
      imgSrc: 'assets/images/octg-threads.webp',
      imgAlt: 'OCTG tubing and casing threads',
      captionTitle: 'API 5CT',
      captionSub: 'فحص أنابيب الإنتاج والتغليف (OCTG) وفقًا لمواصفة API 5CT.',
    },
    standards: AUTHORITATIVE_STANDARDS.ar,
    credentials: AUTHORITATIVE_CREDENTIALS.ar,
    cta: HOME_CONTENT.ar.cta,
  },
};
