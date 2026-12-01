import { Lang } from '../core/services/language.service';

export interface HomeContent {
  seo: { title: string; description: string };
  hero: {
    imgSrc: string;
    imgAlt: string;
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    sub: string;
    primaryCta: string;
    secondaryCta: string;
    panel: { small: string; strong: string; desc: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    quote: string;
    cite: string;
    linkLabel: string;
    imgSrc: string;
    imgAlt: string;
    captionTitle: string;
    captionSub: string;
  };
  servicesOverview: {
    eyebrow: string;
    title: string;
    lede: string;
    feature: { imgSrc: string; imgAlt: string; title: string; desc: string; cta: string };
    cards: { fragment: string; title: string; desc: string; cta: string }[];
  };
  catalogue: {
    eyebrow: string;
    title: string;
    viewAll: string;
    items: { num: string; title: string; std?: string; fragment: string }[];
  };
  credentials: {
    eyebrow: string;
    title: string;
    lede: string;
    items: { num: string; label: string; prefix: string; strong: string; suffix?: string }[];
  };
  international: {
    eyebrow: string;
    title: string;
    lede: string;
    regions: { name: string; countries: string[] }[];
    note: string;
  };
  standards: {
    eyebrow: string;
    title: string;
    lede: string;
    colCode: string;
    colContext: string;
    rows: { code: string; name: string; ctx: string }[];
  };
  cta: { title: string; subtitle: string; buttonLabel: string };
}

export const HOME_CONTENT: Record<Lang, HomeContent> = {
  en: {
    seo: {
      title: 'WINSCO: Independent Inspection & Oilfield Services in Tripoli, Libya',
      description:
        'WINSCO (Worthy Inspection Company) is an independent oilfield inspection and services company based in Tripoli, Libya.',
    },
    hero: {
      imgSrc: 'assets/images/hero-platform.webp',
      imgAlt: 'Offshore oil and gas platform',
      eyebrow: 'Independent Inspection & Oilfield Services',
      titleLine1: 'Precision in Inspection.',
      titleAccent: 'Confidence in Every Operation.',
      sub: 'Professional inspection, testing and technical support for the oil and gas industry, delivered by experienced engineers and independent inspection practices.',
      primaryCta: 'Explore Our Services',
      secondaryCta: 'Contact Us',
      panel: [
        { small: 'Field Support 01', strong: 'Inspection', desc: 'OCTG, drilling & completion equipment' },
        { small: 'Field Support 02', strong: 'Staffing', desc: 'Qualified inspection personnel' },
        { small: 'Field Support 03', strong: 'Logistics', desc: 'Operational & mobilization support' },
      ],
    },
    about: {
      eyebrow: 'About WINSCO',
      title: 'Independent Inspection. Professional Expertise.',
      paragraphs: [
        'WINSCO (Worthy Inspection Company) is an independent inspection and testing services company based in Tripoli, Libya. Our experienced inspection professionals support oilfield operations through specialized inspection, testing and engineering services.',
        'Our inspection staff brings between 15 and 25 years of experience and is qualified and certified by a third-party certifying company in all phases of inspection, in accordance with ASNT-NDT Levels I, II and III and API specifications.',
      ],
      quote: 'WINSCO is a totally independent inspection & testing services company, without conflict of interest.',
      cite: 'WINSCO Company Positioning',
      linkLabel: 'About Us',
      imgSrc: 'assets/images/rig-inspection.webp',
      imgAlt: 'Rig component inspection',
      captionTitle: 'Rig component inspection',
      captionSub: 'Field inspection operations',
    },
    servicesOverview: {
      eyebrow: 'Our Services',
      title: 'Specialized Inspection & Technical Support',
      lede: 'A focused catalogue of inspection, testing and technical support services for the oil and gas industry.',
      feature: {
        imgSrc: 'assets/images/inspection-service.webp',
        imgAlt: 'Inspection',
        title: 'Inspection',
        desc: 'Inspection of OCTG, drilling and completion equipment, lifting and rig components, performed in accordance with API specifications.',
        cta: 'Enquire',
      },
      cards: [
        {
          fragment: 'svc_staff',
          title: 'Staffing',
          desc: 'Qualified inspection and technical personnel for field operations.',
          cta: 'Enquire',
        },
        {
          fragment: 'svc_log',
          title: 'Logistics',
          desc: 'Logistics support for inspection and field service activities.',
          cta: 'Enquire',
        },
      ],
    },
    catalogue: {
      eyebrow: 'Quality & Standards',
      title: 'Technical Service Catalogue',
      viewAll: 'View full catalogue',
      items: [
        { num: '01', title: 'Non-Destructive Testing (NDT)', fragment: 'ndt' },
        { num: '02', title: 'Reception & Construction Monitoring', fragment: 'recept' },
        { num: '03', title: 'Integrity & Inspection Engineering', fragment: 'integ' },
        { num: '04', title: 'Laboratory Testing', fragment: 'lab' },
        { num: '05', title: 'Third Party Mill Surveillance', fragment: 'mill' },
        { num: '06', title: 'Rig Component Inspection Services', fragment: 'rig' },
        { num: '07', title: 'Drilling & Completion Equipment Inspection', std: 'API RP 7G', fragment: 'drill' },
        { num: '08', title: 'Tubing & Casing Inspection (OCTG)', std: 'API 5CT', fragment: 'octg' },
        { num: '09', title: 'Handling & Hoisting Equipment', std: 'API 8A · 8B · 8C · 7K · 7L', fragment: 'hoist' },
        { num: '10', title: 'Calibration & Verification of Measuring and Control Instruments', fragment: 'calib' },
      ],
    },
    credentials: {
      eyebrow: 'Experience & Expertise',
      title: 'Qualified People. Proven Practice.',
      lede: 'The strength of WINSCO lies in the experience and qualification of its inspection professionals.',
      items: [
        { num: '01', label: 'Staff Experience', prefix: 'Between ', strong: '15 and 25 years', suffix: ' of inspection experience' },
        { num: '02', label: 'Personnel Certification', prefix: 'Qualified & certified in all phases of inspection per ', strong: 'ASNT-NDT Level I, II & III' },
        { num: '03', label: 'API Specifications', prefix: 'Inspection performed ', strong: 'in accordance with API specifications' },
        { num: '04', label: 'Drilling Equipment', prefix: 'Qualified to perform inspection per ', strong: 'API DS-1 & NS-2' },
        { num: '05', label: 'Independence', prefix: 'A totally independent inspection & testing company, ', strong: 'without conflict of interest' },
        { num: '06', label: 'Availability', prefix: 'High-quality service, ', strong: '24 hours of every day', suffix: ', with modern technical equipment' },
      ],
    },
    international: {
      eyebrow: 'International Experience',
      title: 'Experience Beyond Borders',
      lede: 'Our engineers have contributed to projects and operations across multiple countries and regions.',
      regions: [
        { name: 'Africa', countries: ['Tunisia', 'Algeria', 'Libya', 'Mauritania', 'Egypt'] },
        { name: 'Europe', countries: ['France', 'Italy', 'Germany', 'Belgium', 'United Kingdom'] },
        { name: 'Asia', countries: ['China'] },
        { name: 'Americas', countries: ['Mexico', 'Argentina'] },
      ],
      note: 'Countries where WINSCO engineers have worked with companies worldwide, presented as professional experience rather than branch locations.',
    },
    standards: {
      eyebrow: 'Quality & Standards',
      title: 'Recognized Technical Standards',
      lede: 'Our inspection activities reference internationally recognized standards and specifications.',
      colCode: 'Referenced Standard',
      colContext: 'Application Context',
      rows: [
        { code: 'ASNT-NDT L1 / L2 / L3', name: 'ASNT-NDT Levels I, II & III', ctx: 'Personnel qualification & certification phases' },
        { code: 'API', name: 'API Specifications', ctx: 'Inspection in accordance with API specifications' },
        { code: 'API RP 7G', name: 'API RP 7G', ctx: 'Drilling & completion equipment inspection' },
        { code: 'API DS-1', name: 'API DS-1', ctx: 'Drilling equipment inspection' },
        { code: 'API NS-2', name: 'API NS-2', ctx: 'Inspection of drilling tubulars' },
        { code: 'API 5CT', name: 'API 5CT', ctx: 'Tubing & casing (OCTG) inspection' },
        { code: 'API 8A/8B/8C/7K/7L', name: 'API 8A · 8B · 8C · 7K · 7L', ctx: 'Handling & hoisting equipment' },
        { code: 'OEM', name: 'OEM Standards', ctx: 'Handling & hoisting equipment: original equipment manufacturer requirements' },
      ],
    },
    cta: {
      title: 'Looking for Reliable Inspection Services?',
      subtitle: 'Get in touch with our team to discuss your inspection and technical service requirements.',
      buttonLabel: 'Contact WINSCO',
    },
  },
  ar: {
    seo: {
      title: 'وينسكو: خدمات الفحص المستقل وحقول النفط في طرابلس، ليبيا',
      description:
        'وينسكو (Worthy Inspection Company) شركة مستقلة لخدمات فحص حقول النفط والخدمات النفطية، مقرها طرابلس، ليبيا.',
    },
    hero: {
      imgSrc: 'assets/images/hero-platform.webp',
      imgAlt: 'Offshore oil and gas platform',
      eyebrow: 'خدمات فحص مستقلة وخدمات حقول النفط',
      titleLine1: 'الدقّة في التفتيش.',
      titleAccent: 'الثقة في كل عملية.',
      sub: 'خدمات فحص واختبار ودعم فني احترافية لصناعة النفط والغاز، يقدّمها مهندسون ذوو خبرة وممارسات تفتيش مستقلة.',
      primaryCta: 'استكشف خدماتنا',
      secondaryCta: 'اتصل بنا',
      panel: [
        { small: 'الدعم الميداني 01', strong: 'التفتيش', desc: 'أنابيب OCTG ومعدات الحفر والإكمال' },
        { small: 'الدعم الميداني 02', strong: 'الكوادر', desc: 'مهندسو تفتيش مؤهلون' },
        { small: 'الدعم الميداني 03', strong: 'اللوجستيات', desc: 'دعم العمليات والتجهيز الميداني' },
      ],
    },
    about: {
      eyebrow: 'عن وينسكو',
      title: 'تفتيش مستقل. خبرة مهنية.',
      paragraphs: [
        'وينسكو (Worthy Inspection Company) شركة مستقلة لخدمات الفحص والاختبار، مقرها طرابلس، ليبيا. يدعم مهندسونا ومتخصصونا ذوو الخبرة عمليات حقول النفط من خلال خدمات فحص واختبار وهندسة متخصصة.',
        'يتمتع فريق التفتيش لدينا بخبرة تتراوح بين 15 و25 عامًا، وهو مؤهل ومعتمد من جهة اعتماد طرف ثالث في جميع مراحل التفتيش وفقًا لمستويات ASNT-NDT الأول والثاني والثالث ومواصفات API.',
      ],
      quote: 'وينسكو شركة مستقلة تمامًا لخدمات الفحص والاختبار، دون أي تضارب في المصالح.',
      cite: 'تموضع شركة وينسكو',
      linkLabel: 'من نحن',
      imgSrc: 'assets/images/rig-inspection.webp',
      imgAlt: 'فحص مكونات أجهزة الحفر',
      captionTitle: 'فحص مكونات أجهزة الحفر',
      captionSub: 'عمليات التفتيش الميداني',
    },
    servicesOverview: {
      eyebrow: 'خدماتنا',
      title: 'خدمات تفتيش ودعم فني متخصصة',
      lede: 'محفظة مركزة من خدمات الفحص والاختبار والدعم الفني لصناعة النفط والغاز.',
      feature: {
        imgSrc: 'assets/images/inspection-service.webp',
        imgAlt: 'التفتيش',
        title: 'التفتيش',
        desc: 'فحص أنابيب OCTG ومعدات الحفر والإكمال ومعدات الرفع ومكونات أجهزة الحفر وفقًا لمواصفات API.',
        cta: 'استفسر',
      },
      cards: [
        {
          fragment: 'svc_staff',
          title: 'الكوادر',
          desc: 'مهندسو وفنيو تفتيش مؤهلون للعمليات الميدانية.',
          cta: 'استفسر',
        },
        {
          fragment: 'svc_log',
          title: 'اللوجستيات',
          desc: 'دعم لوجستي لأنشطة التفتيش والخدمات الميدانية.',
          cta: 'استفسر',
        },
      ],
    },
    catalogue: {
      eyebrow: 'الجودة والمعايير',
      title: 'الفهرس الفني للخدمات',
      viewAll: 'عرض الفهرس الكامل',
      items: [
        { num: '01', title: 'Non-Destructive Testing (NDT)', fragment: 'ndt' },
        { num: '02', title: 'Reception & Construction Monitoring', fragment: 'recept' },
        { num: '03', title: 'Integrity & Inspection Engineering', fragment: 'integ' },
        { num: '04', title: 'Laboratory Testing', fragment: 'lab' },
        { num: '05', title: 'Third Party Mill Surveillance', fragment: 'mill' },
        { num: '06', title: 'Rig Component Inspection Services', fragment: 'rig' },
        { num: '07', title: 'Drilling & Completion Equipment Inspection', std: 'API RP 7G', fragment: 'drill' },
        { num: '08', title: 'Tubing & Casing Inspection (OCTG)', std: 'API 5CT', fragment: 'octg' },
        { num: '09', title: 'Handling & Hoisting Equipment', std: 'API 8A · 8B · 8C · 7K · 7L', fragment: 'hoist' },
        { num: '10', title: 'Calibration & Verification of Measuring and Control Instruments', fragment: 'calib' },
      ],
    },
    credentials: {
      eyebrow: 'الخبرة والكفاءة',
      title: 'كوادر مؤهلة. ممارسة مجرّبة.',
      lede: 'تكمن قوة وينسكو في خبرة مفتشيها ومؤهلاتهم المهنية.',
      items: [
        { num: '01', label: 'خبرة الفريق', prefix: 'خبرة في التفتيش تتراوح بين ', strong: '15 و25 عامًا' },
        { num: '02', label: 'اعتماد الكوادر', prefix: 'مؤهلون ومعتمدون في جميع مراحل التفتيش وفق ', strong: 'مستويات ASNT-NDT I وII وIII' },
        { num: '03', label: 'مواصفات API', prefix: 'يتم إجراء التفتيش ', strong: 'وفقًا لمواصفات API' },
        { num: '04', label: 'معدات الحفر', prefix: 'مؤهلون لإجراء التفتيش وفق ', strong: 'API DS-1 و NS-2' },
        { num: '05', label: 'الاستقلالية', prefix: 'شركة فحص واختبار مستقلة تمامًا، ', strong: 'دون تضارب في المصالح' },
        { num: '06', label: 'الجاهزية', prefix: 'خدمة عالية الجودة، ', strong: 'على مدار 24 ساعة', suffix: '، بأحدث المعدات التقنية' },
      ],
    },
    international: {
      eyebrow: 'خبرة دولية',
      title: 'خبرة تتجاوز الحدود',
      lede: 'ساهم مهندسونا في مشاريع وعمليات في عدة دول ومناطق.',
      regions: [
        { name: 'أفريقيا', countries: ['تونس', 'الجزائر', 'ليبيا', 'موريتانيا', 'مصر'] },
        { name: 'أوروبا', countries: ['فرنسا', 'إيطاليا', 'ألمانيا', 'بلجيكا', 'المملكة المتحدة'] },
        { name: 'آسيا', countries: ['الصين'] },
        { name: 'أمريكا', countries: ['المكسيك', 'الأرجنتين'] },
      ],
      note: 'الدول التي عمل فيها مهندسو وينسكو مع شركات حول العالم. تُعرض هذه القائمة كخبرة مهنية وليست مواقع فروع.',
    },
    standards: {
      eyebrow: 'الجودة والمعايير',
      title: 'معايير فنية معتمدة',
      lede: 'تستند أنشطة التفتيش لدينا إلى معايير ومواصفات معترف بها دوليًا.',
      colCode: 'المعيار المرجعي',
      colContext: 'سياق التطبيق',
      rows: [
        { code: 'ASNT-NDT L1 / L2 / L3', name: 'ASNT-NDT Levels I, II & III', ctx: 'Personnel qualification & certification phases' },
        { code: 'API', name: 'API Specifications', ctx: 'Inspection in accordance with API specifications' },
        { code: 'API RP 7G', name: 'API RP 7G', ctx: 'Drilling & completion equipment inspection' },
        { code: 'API DS-1', name: 'API DS-1', ctx: 'Drilling equipment inspection' },
        { code: 'API NS-2', name: 'API NS-2', ctx: 'Inspection of drilling tubulars' },
        { code: 'API 5CT', name: 'API 5CT', ctx: 'Tubing & casing (OCTG) inspection' },
        { code: 'API 8A/8B/8C/7K/7L', name: 'API 8A · 8B · 8C · 7K · 7L', ctx: 'Handling & hoisting equipment' },
        { code: 'OEM', name: 'OEM Standards', ctx: 'Handling & hoisting equipment: original equipment manufacturer requirements' },
      ],
    },
    cta: {
      title: 'هل تبحث عن خدمات تفتيش موثوقة؟',
      subtitle: 'تواصل مع فريقنا لمناقشة متطلباتك من خدمات الفحص والدعم الفني.',
      buttonLabel: 'اتصل بوينسكو',
    },
  },
};
