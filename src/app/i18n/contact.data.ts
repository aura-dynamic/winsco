import { Lang } from '../core/services/language.service';

export interface ContactContent {
  seo: { title: string; description: string };
  hero: {
    homeLabel: string;
    currentLabel: string;
    title: string;
    lede: string;
  };
  info: {
    heading: string;
    telLabel: string;
    whatsappLabel: string;
    whatsappAria: string;
    emailLabel: string;
    addressLabel: string;
    addressValue: string;
    companyLabel: string;
    companyValue: string;
  };
  form: {
    eyebrow: string;
    heading: string;
    nameLabel: string;
    companyLabel: string;
    emailLabel: string;
    phoneLabel: string;
    phoneOpt: string;
    serviceLabel: string;
    servicePlaceholder: string;
    services: { value: string; label: string }[];
    messageLabel: string;
    requiredMsg: string;
    emailMsg: string;
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successMsg: string;
    errorTitle: string;
    errorMsg: string;
    notConfiguredMsg: string;
    privacyNote: string;
  };
  visit: {
    eyebrow: string;
    heading: string;
    text: string;
    addressEyebrow: string;
    companyName: string;
    addressLine: string;
  };
}

export const CONTACT_CONTENT: Record<Lang, ContactContent> = {
  en: {
    seo: {
      title: 'Contact WINSCO: Independent Inspection & Oilfield Services',
      description: 'For all enquiries, please contact our team using the details below or the enquiry form.',
    },
    hero: {
      homeLabel: 'Home',
      currentLabel: 'Contact',
      title: 'Contact',
      lede: 'For all enquiries, please contact our team using the details below or the enquiry form.',
    },
    info: {
      heading: 'Contact Information',
      telLabel: 'Telephone',
      whatsappLabel: 'WhatsApp',
      whatsappAria: 'WhatsApp +218 91 500 6777',
      emailLabel: 'Email',
      addressLabel: 'Address',
      addressValue: 'Gargaresh Road, km 7, Tripoli, Libya',
      companyLabel: 'Company',
      companyValue: 'WINSCO (Worthy Inspection Company)',
    },
    form: {
      eyebrow: 'Send an Enquiry',
      heading: 'Send an Enquiry',
      nameLabel: 'Full Name *',
      companyLabel: 'Company Name *',
      emailLabel: 'Business Email *',
      phoneLabel: 'Telephone',
      phoneOpt: '(optional)',
      serviceLabel: 'Service of Interest *',
      servicePlaceholder: 'Select a service…',
      services: [
        { value: 'general', label: 'General Enquiry' },
        { value: 'ndt', label: 'Non-Destructive Testing (NDT)' },
        { value: 'recept', label: 'Reception & Construction Monitoring' },
        { value: 'integ', label: 'Integrity & Inspection Engineering' },
        { value: 'lab', label: 'Laboratory Testing' },
        { value: 'mill', label: 'Third Party Mill Surveillance' },
        { value: 'rig', label: 'Rig Component Inspection Services' },
        { value: 'drill', label: 'Drilling & Completion Equipment Inspection' },
        { value: 'octg', label: 'Tubing & Casing Inspection (OCTG)' },
        { value: 'hoist', label: 'Handling & Hoisting Equipment' },
        { value: 'calib', label: 'Calibration & Verification of Measuring and Control Instruments' },
      ],
      messageLabel: 'Enquiry Message *',
      requiredMsg: 'This field is required.',
      emailMsg: 'Please enter a valid email address.',
      submitLabel: 'Submit Enquiry',
      submittingLabel: 'Sending…',
      successTitle: 'Thank you.',
      successMsg: 'Your enquiry has been sent. Our team will respond as soon as possible.',
      errorTitle: 'Submission failed.',
      errorMsg:
        'Unable to send your enquiry right now. Please try again or contact us directly by telephone or email.',
      notConfiguredMsg:
        'Online form submission requires a Web3Forms access key. Please contact us directly by telephone (+218 91 111 10 17) or email (winsco.infos@winsco.ly).',
      privacyNote: 'Your details are used only to respond to this enquiry.',
    },
    visit: {
      eyebrow: 'Visit Us',
      heading: 'Visit Us',
      text: 'WINSCO is located on Gargaresh Road at kilometre 7, Tripoli, Libya. Contact us in advance to arrange a meeting with our team.',
      addressEyebrow: 'Address',
      companyName: 'WINSCO (Worthy Inspection Company)',
      addressLine: 'Gargaresh Road, km 7, Tripoli, Libya',
    },
  },
  ar: {
    seo: {
      title: 'اتصل بنا: وينسكو لخدمات الفحص المستقل وحقول النفط',
      description: 'لجميع الاستفسارات، يرجى التواصل مع فريقنا باستخدام البيانات أدناه أو نموذج الاستفسار.',
    },
    hero: {
      homeLabel: 'الرئيسية',
      currentLabel: 'اتصل بنا',
      title: 'اتصل بنا',
      lede: 'لجميع الاستفسارات، يرجى التواصل مع فريقنا باستخدام البيانات أدناه أو نموذج الاستفسار.',
    },
    info: {
      heading: 'معلومات التواصل',
      telLabel: 'الهاتف',
      whatsappLabel: 'واتساب',
      whatsappAria: 'واتساب \u2066+218 91 500 6777\u2069',
      emailLabel: 'البريد الإلكتروني',
      addressLabel: 'العنوان',
      addressValue: 'طريق قرقارش، الكيلومتر 7، طرابلس، ليبيا',
      companyLabel: 'الشركة',
      companyValue: 'WINSCO (Worthy Inspection Company)',
    },
    form: {
      eyebrow: 'أرسل استفسارك',
      heading: 'أرسل استفسارك',
      nameLabel: 'الاسم الكامل *',
      companyLabel: 'اسم الشركة *',
      emailLabel: 'البريد الإلكتروني للعمل *',
      phoneLabel: 'الهاتف',
      phoneOpt: '(اختياري)',
      serviceLabel: 'الخدمة المطلوبة *',
      servicePlaceholder: 'اختر الخدمة…',
      services: [
        { value: 'general', label: 'استفسار عام' },
        { value: 'ndt', label: 'Non-Destructive Testing (NDT)' },
        { value: 'recept', label: 'Reception & Construction Monitoring' },
        { value: 'integ', label: 'Integrity & Inspection Engineering' },
        { value: 'lab', label: 'Laboratory Testing' },
        { value: 'mill', label: 'Third Party Mill Surveillance' },
        { value: 'rig', label: 'Rig Component Inspection Services' },
        { value: 'drill', label: 'Drilling & Completion Equipment Inspection' },
        { value: 'octg', label: 'Tubing & Casing Inspection (OCTG)' },
        { value: 'hoist', label: 'Handling & Hoisting Equipment' },
        { value: 'calib', label: 'Calibration & Verification of Measuring and Control Instruments' },
      ],
      messageLabel: 'نص الاستفسار *',
      requiredMsg: 'هذا الحقل مطلوب.',
      emailMsg: 'يرجى إدخال بريد إلكتروني صحيح.',
      submitLabel: 'إرسال الاستفسار',
      submittingLabel: 'جارٍ الإرسال…',
      successTitle: 'شكرًا لك.',
      successMsg: 'تم إرسال استفسارك بنجاح، وسيرد فريقنا في أقرب وقت ممكن.',
      errorTitle: 'تعذّر الإرسال.',
      errorMsg:
        'تعذّر إرسال الاستفسار في الوقت الحالي. يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة عبر الهاتف أو البريد الإلكتروني.',
      notConfiguredMsg:
        'يتطلب إرسال النموذج عبر الإنترنت تفعيل مفتاح Web3Forms. يرجى التواصل معنا مباشرة عبر الهاتف (\u2066+218 91 111 10 17\u2069) أو البريد الإلكتروني (winsco.infos@winsco.ly).',
      privacyNote: 'تُستخدم بياناتك فقط للرد على هذا الاستفسار.',
    },
    visit: {
      eyebrow: 'زيارتنا',
      heading: 'زيارتنا',
      text: 'تقع وينسكو على طريق قرقارش عند الكيلومتر السابع، طرابلس، ليبيا. تواصل معنا مسبقًا لترتيب لقاء مع فريقنا.',
      addressEyebrow: 'العنوان',
      companyName: 'WINSCO (Worthy Inspection Company)',
      addressLine: 'طريق قرقارش، الكيلومتر 7، طرابلس، ليبيا',
    },
  },
};
