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
    cards: { title: string; desc: string; cta: string }[];
  };
  capabilities: {
    eyebrow: string;
    title: string;
    lede: string;
    viewAll: string;
    items: { title: string; std?: string; desc: string; fragment: string }[];
  };
  trustPoints: {
    eyebrow: string;
    title: string;
    lede: string;
    linkLabel: string;
    items: { num: string; label: string; prefix: string; strong: string; suffix?: string }[];
  };
  international: {
    eyebrow: string;
    title: string;
    lede: string;
    regions: { name: string; countries: string[] }[];
    note: string;
  };
  standardsOverview: {
    eyebrow: string;
    title: string;
    lede: string;
    tags: string[];
    linkLabel: string;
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
      quote:
        'WINSCO is a totally independent inspection & testing services company, without conflict of interest.',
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
          title: 'Staffing',
          desc: 'Qualified inspection and technical personnel for field operations.',
          cta: 'Enquire',
        },
        {
          title: 'Logistics',
          desc: 'Logistics support for inspection and field service activities.',
          cta: 'Enquire',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Core Inspection Capabilities',
      title: 'Inspection Disciplines Overview',
      lede: "Selected disciplines within WINSCO's wider technical service offering across ten specialized categories. Visit the Services page to view the complete catalogue.",
      viewAll: 'Explore All 10 Services',
      items: [
        {
          title: 'Non-Destructive Testing (NDT)',
          std: 'ASNT-NDT L1 · L2 · L3',
          desc: 'Equipment and component testing performed by third-party certified NDT personnel.',
          fragment: 'ndt',
        },
        {
          title: 'Drilling & Completion Equipment Inspection',
          std: 'API RP 7G · DS-1 · NS-2',
          desc: 'Inspection of drilling and completion tools and tubulars against industry specifications.',
          fragment: 'drill',
        },
        {
          title: 'Tubing & Casing Inspection (OCTG)',
          std: 'API 5CT',
          desc: 'Specialized OCTG tubing and casing inspection for field and yard operations.',
          fragment: 'octg',
        },
        {
          title: 'Handling, Hoisting & Rig Components',
          std: 'API 8A · 8B · 8C · 7K · 7L · OEM',
          desc: 'Inspection of lifting, handling, hoisting equipment and rig components, alongside calibration and laboratory support.',
          fragment: 'hoist',
        },
      ],
    },
    trustPoints: {
      eyebrow: 'Experience & Expertise',
      title: 'Qualified People. Proven Practice.',
      lede: 'Core commitments behind every inspection assignment.',
      linkLabel: 'View Quality & Standards',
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
          label: 'Third-Party Certification',
          prefix: 'Qualified and certified in all phases of inspection per ',
          strong: 'ASNT-NDT Levels I, II & III',
        },
        {
          num: '03',
          label: 'Total Independence',
          prefix: 'A totally independent inspection & testing company, ',
          strong: 'without conflict of interest',
        },
      ],
    },
    international: {
      eyebrow: 'International Experience',
      title: 'Experience Beyond Borders',
      lede: 'Countries where WINSCO engineers have contributed to oilfield projects with companies worldwide, presented as individual team experience rather than branch locations.',
      regions: [
        { name: 'Africa', countries: ['Tunisia', 'Algeria', 'Libya', 'Mauritania', 'Egypt'] },
        { name: 'Europe', countries: ['France', 'Italy', 'Germany', 'Belgium', 'United Kingdom'] },
        { name: 'Asia', countries: ['China'] },
        { name: 'Americas', countries: ['Mexico', 'Argentina'] },
      ],
      note: 'Countries listed represent prior professional experience gained by WINSCO engineers, not WINSCO branch offices or subsidiaries.',
    },
    standardsOverview: {
      eyebrow: 'Quality & Standards',
      title: 'Referenced Technical Standards',
      lede: 'Our inspection practices follow recognized international frameworks. Full specifications and personnel qualification records are detailed on our Quality & Standards page.',
      tags: [
        'ASNT-NDT L1 / L2 / L3',
        'API RP 7G',
        'API DS-1',
        'API NS-2',
        'API 5CT',
        'API 8A · 8B · 8C · 7K · 7L',
        'OEM Standards',
      ],
      linkLabel: 'Explore Quality & Standards',
    },
    cta: {
      title: 'Looking for Reliable Inspection Services?',
      subtitle:
        'Get in touch with our team to discuss your inspection and technical service requirements.',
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
          title: 'الكوادر',
          desc: 'مهندسو وفنيو تفتيش مؤهلون للعمليات الميدانية.',
          cta: 'استفسر',
        },
        {
          title: 'اللوجستيات',
          desc: 'دعم لوجستي لأنشطة التفتيش والخدمات الميدانية.',
          cta: 'استفسر',
        },
      ],
    },
    capabilities: {
      eyebrow: 'قدرات التفتيش الأساسية',
      title: 'نظرة عامة على مجالات التفتيش',
      lede: 'تُعد هذه المجالات الأربعة تخصصات مختارة ضمن نطاق خدمات وينسكو الفنية الأوسع الذي يشمل عشر فئات متخصصة، ويمكن استعراض القائمة الكاملة في صفحة خدماتنا.',
      viewAll: 'استعراض جميع الخدمات العشر',
      items: [
        {
          title: 'Non-Destructive Testing (NDT)',
          std: 'ASNT-NDT L1 · L2 · L3',
          desc: 'فحوصات غير إتلافية للمعدات والمكونات بكوادر معتمدة من طرف ثالث.',
          fragment: 'ndt',
        },
        {
          title: 'Drilling & Completion Equipment Inspection',
          std: 'API RP 7G · DS-1 · NS-2',
          desc: 'فحص معدات الحفر والإكمال والأنابيب وفقًا لمواصفات الصناعة المعتمدة.',
          fragment: 'drill',
        },
        {
          title: 'Tubing & Casing Inspection (OCTG)',
          std: 'API 5CT',
          desc: 'فحص أنابيب الإنتاج والتغليف (OCTG) في الساحات ومواقع العمليات.',
          fragment: 'octg',
        },
        {
          title: 'Handling, Hoisting & Rig Components',
          std: 'API 8A · 8B · 8C · 7K · 7L · OEM',
          desc: 'فحص معدات المناولة والرفع ومكونات أجهزة الحفر، إلى جانب المعايرة والاختبارات المخبرية.',
          fragment: 'hoist',
        },
      ],
    },
    trustPoints: {
      eyebrow: 'الخبرة والكفاءة',
      title: 'كوادر مؤهلة. ممارسة مجرّبة.',
      lede: 'ركائز أساسية تدعم كل مهمة تفتيش.',
      linkLabel: 'عرض الجودة والمعايير',
      items: [
        {
          num: '01',
          label: 'خبرة الفريق',
          prefix: 'خبرة في التفتيش تتراوح بين ',
          strong: '15 و25 عامًا',
        },
        {
          num: '02',
          label: 'اعتماد طرف ثالث',
          prefix: 'مؤهلون ومعتمدون في جميع مراحل التفتيش وفق ',
          strong: 'مستويات ASNT-NDT I وII وIII',
        },
        {
          num: '03',
          label: 'الاستقلالية التامة',
          prefix: 'شركة فحص واختبار مستقلة تمامًا، ',
          strong: 'دون تضارب في المصالح',
        },
      ],
    },
    international: {
      eyebrow: 'خبرة دولية',
      title: 'خبرة تتجاوز الحدود',
      lede: 'دول شارك مهندسو وينسكو فيها في مشاريع حقول النفط مع شركات عالمية، وتُعرض هذه القائمة كخبرة مهنية للفريق وليست مواقع فروع للشركة.',
      regions: [
        { name: 'أفريقيا', countries: ['تونس', 'الجزائر', 'ليبيا', 'موريتانيا', 'مصر'] },
        { name: 'أوروبا', countries: ['فرنسا', 'إيطاليا', 'ألمانيا', 'بلجيكا', 'المملكة المتحدة'] },
        { name: 'آسيا', countries: ['الصين'] },
        { name: 'أمريكا', countries: ['المكسيك', 'الأرجنتين'] },
      ],
      note: 'الدول المدرجة تمثل خبرة مهنية سابقة لمهندسي وينسكو في مشاريع دولية، وليست فروعًا أو مكاتب تابعة للشركة.',
    },
    standardsOverview: {
      eyebrow: 'الجودة والمعايير',
      title: 'معايير فنية معتمدة',
      lede: 'تستند ممارسات التفتيش لدينا إلى أطر ومواصفات دولية معتمدة، وتتوفر التفاصيل الكاملة وسجلات تأهيل الكوادر في صفحة الجودة والمعايير.',
      tags: [
        'ASNT-NDT L1 / L2 / L3',
        'API RP 7G',
        'API DS-1',
        'API NS-2',
        'API 5CT',
        'API 8A · 8B · 8C · 7K · 7L',
        'OEM Standards',
      ],
      linkLabel: 'استعراض الجودة والمعايير',
    },
    cta: {
      title: 'هل تبحث عن خدمات تفتيش موثوقة؟',
      subtitle: 'تواصل مع فريقنا لمناقشة متطلباتك من خدمات الفحص والدعم الفني.',
      buttonLabel: 'اتصل بوينسكو',
    },
  },
};
