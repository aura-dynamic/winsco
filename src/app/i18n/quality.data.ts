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
  standards: HomeContent['standards'] & { note: string };
  credentials: HomeContent['credentials'];
  cta: HomeContent['cta'];
}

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
    standards: {
      ...HOME_CONTENT.en.standards,
      note: 'Standards are referenced in the context of the services shown. WINSCO personnel qualification is certified by a third-party certifying company.',
    },
    credentials: HOME_CONTENT.en.credentials,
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
    standards: {
      ...HOME_CONTENT.ar.standards,
      note: 'تُذكر المعايير في سياق الخدمات المعروضة. تأهيل كوادر وينسكو معتمد من جهة اعتماد طرف ثالث.',
    },
    credentials: HOME_CONTENT.ar.credentials,
    cta: HOME_CONTENT.ar.cta,
  },
};
