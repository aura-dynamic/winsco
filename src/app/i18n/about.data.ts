import { Lang } from '../core/services/language.service';
import { HOME_CONTENT, HomeContent } from './home.data';

export interface AboutContent {
  seo: { title: string; description: string };
  hero: {
    homeLabel: string;
    currentLabel: string;
    title: string;
    lede: string;
  };
  whoWeAre: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    quote: string;
    cite: string;
    imgSrc: string;
    imgAlt: string;
    captionTitle: string;
    captionSub: string;
  };
  mission: {
    eyebrow: string;
    quote: string;
  };
  independence: {
    imgSrc: string;
    imgAlt: string;
    captionTitle: string;
    captionSub: string;
    eyebrow: string;
    title: string;
    text: string;
    linkLabel: string;
  };
  credentials: HomeContent['credentials'];
  international: HomeContent['international'];
  cta: HomeContent['cta'];
}

export const ABOUT_CONTENT: Record<Lang, AboutContent> = {
  en: {
    seo: {
      title: 'About WINSCO (Worthy Inspection Company), Tripoli, Libya',
      description:
        'An independent inspection & testing services company serving the oil and gas industry from Tripoli, Libya.',
    },
    hero: {
      homeLabel: 'Home',
      currentLabel: 'About Us',
      title: 'About WINSCO',
      lede: 'An independent inspection & testing services company serving the oil and gas industry from Tripoli, Libya.',
    },
    whoWeAre: {
      eyebrow: 'Who We Are',
      title: 'Independent Inspection. Professional Expertise.',
      paragraphs: [
        'WINSCO (Worthy Inspection Company) is based in Tripoli, Libya, and specializes in OCTG, drilling and completion equipment, lifting and rig components inspection.',
        'WINSCO is promoted by highly qualified inspection and testing engineers and management personnel. We offer a high-quality service, 24 hours of every day, using the latest technological equipment.',
      ],
      quote: 'WINSCO is a totally independent inspection & testing services company, without conflict of interest.',
      cite: 'WINSCO Company Positioning',
      imgSrc: 'assets/images/about-inspection.webp',
      imgAlt: 'Rig component inspection',
      captionTitle: 'Rig component inspection',
      captionSub: 'Field inspection operations',
    },
    mission: {
      eyebrow: 'Our Mission',
      quote: '“Our mission is to provide better services in a shorter time.”',
    },
    independence: {
      imgSrc: 'assets/images/rig-inspection.webp',
      imgAlt: 'Total Independence',
      captionTitle: 'Total Independence',
      captionSub: 'WINSCO Company Positioning',
      eyebrow: 'About WINSCO',
      title: 'Total Independence',
      text: 'WINSCO is a totally independent inspection & testing services company, without conflict of interest. Our clients receive objective, unbiased inspection results. This commitment underpins every service we deliver.',
      linkLabel: 'Our Services',
    },
    credentials: HOME_CONTENT.en.credentials,
    international: HOME_CONTENT.en.international,
    cta: HOME_CONTENT.en.cta,
  },
  ar: {
    seo: {
      title: 'من نحن: وينسكو، طرابلس، ليبيا',
      description:
        'شركة مستقلة لخدمات الفحص والاختبار تخدم صناعة النفط والغاز من طرابلس، ليبيا.',
    },
    hero: {
      homeLabel: 'الرئيسية',
      currentLabel: 'من نحن',
      title: 'عن وينسكو',
      lede: 'شركة مستقلة لخدمات الفحص والاختبار تخدم صناعة النفط والغاز من طرابلس، ليبيا.',
    },
    whoWeAre: {
      eyebrow: 'من نحن',
      title: 'تفتيش مستقل. خبرة مهنية.',
      paragraphs: [
        'وينسكو (Worthy Inspection Company) مقرها طرابلس، ليبيا، ومتخصصة في فحص أنابيب OCTG ومعدات الحفر والإكمال ومعدات الرفع ومكونات أجهزة الحفر.',
        'تأسست وينسكو على يد مهندسين فحص واختبار وكوادر إدارية عالية المؤهل. نقدم خدمة عالية الجودة، على مدار 24 ساعة، وباستخدام أحدث المعدات التقنية.',
      ],
      quote: 'وينسكو شركة مستقلة تمامًا لخدمات الفحص والاختبار، دون أي تضارب في المصالح.',
      cite: 'تموضع شركة وينسكو',
      imgSrc: 'assets/images/about-inspection.webp',
      imgAlt: 'فحص مكونات أجهزة الحفر',
      captionTitle: 'فحص مكونات أجهزة الحفر',
      captionSub: 'عمليات التفتيش الميداني',
    },
    mission: {
      eyebrow: 'مهمتنا',
      quote: '«مهمتنا هي تقديم خدمات أفضل في وقت أقصر.»',
    },
    independence: {
      imgSrc: 'assets/images/rig-inspection.webp',
      imgAlt: 'استقلالية تامة',
      captionTitle: 'استقلالية تامة',
      captionSub: 'تموضع شركة وينسكو',
      eyebrow: 'عن وينسكو',
      title: 'استقلالية تامة',
      text: 'وينسكو شركة مستقلة تمامًا لخدمات الفحص والاختبار، دون أي تضارب في المصالح. يحصل عملاؤنا على نتائج تفتيش موضوعية وغير متحيزة، وهو التزام يشكل أساس كل خدمة نقدمها.',
      linkLabel: 'خدماتنا',
    },
    credentials: HOME_CONTENT.ar.credentials,
    international: HOME_CONTENT.ar.international,
    cta: HOME_CONTENT.ar.cta,
  },
};
