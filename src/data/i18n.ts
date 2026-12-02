import type { LanguageCode } from '../db/types';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  status: 'Live' | 'Partial — awaiting native-speaker review';
  description: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    status: 'Live',
    description: 'Complete plain-language interface and offline learning content.',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    status: 'Live',
    description: 'सरल हिन्दी में नेविगेशन, सहायता और मुख्य शैक्षिक सामग्री।',
  },
  {
    code: 'garhwali',
    name: 'Garhwali',
    nativeName: 'गढ़वळि',
    status: 'Partial — awaiting native-speaker review',
    description: 'Core navigation, greeting & local voice script preview; awaiting full native-speaker & clinical validation.',
  },
  {
    code: 'kumaoni',
    name: 'Kumaoni',
    nativeName: 'कुमाऊँनी',
    status: 'Partial — awaiting native-speaker review',
    description: 'Core navigation, greeting & local voice script preview; awaiting full native-speaker & clinical validation.',
  },
];

export const EMERGENCY_WORDING: Record<LanguageCode, string> = {
  en: 'In an emergency, call 112. For support, call 14446 or 14416.',
  hi: 'आपात स्थिति में 112 पर कॉल करें। सहायता के लिए 14446 या 14416 पर कॉल करें।',
  garhwali: 'आपात स्थिति मा 112 पर कॉल करा। सहायता खातिर 14446 या 14416 पर कॉल करा। (In an emergency, call 112. For support, call 14446 or 14416.)',
  kumaoni: 'आपात स्थिति में 112 पर फोन करिया। मदद लै 14446 या 14416 पर फोन करिया। (In an emergency, call 112. For support, call 14446 or 14416.)',
};

export const DISCLAIMER_TEXT: Record<LanguageCode, string> = {
  en: 'Sahyog provides educational and self-help support. It does not diagnose, treat, or replace care from a qualified professional. In an emergency, call 112. For support, call 14446 or 14416.',
  hi: 'सहयोग केवल शैक्षिक और स्व-सहायता जानकारी प्रदान करता है। यह किसी योग्य विशेषज्ञ द्वारा निदान या उपचार का विकल्प नहीं है। आपात स्थिति में 112 पर कॉल करें। सहायता के लिए 14446 या 14416 पर कॉल करें।',
  garhwali: 'सहयोग केवल जागरूकता अर स्व-सहायता खातिर छ। यो डॉक्टरी निदान या इलाज को विकल्प नी छ। आपात स्थिति मा 112, सहायता खातिर 14446 या 14416 पर कॉल करा।',
  kumaoni: 'सहयोग सिर्फ जानकारी और स्व-सहायता लै छ। यो डॉक्टरी जांच या इलाज को विकल्प न्हैं। आपात स्थिति में 112, मदद लै 14446 या 14416 पर कॉल करिया।',
};

export const FALLBACK_BANNER_TEXT =
  'Partial regional translation preview: core headings and voice scripts are shown in your selected language, with English/Hindi fallback for detailed educational content awaiting native-speaker review.';

export interface TranslationStrings {
  appName: string;
  tagline: string;
  hindiTagline: string;
  greeting: string;
  worksOffline: string;
  offlineModeNotice: string;
  navTrail: string;
  navDiscover: string;
  navWellbeing: string;
  navCare: string;
  navUttarakhand: string;
  getHelpShort: string;
  emergencyLine: string;
  dailySupportMessage: string;
  stealthAppName: string;
}

const EN: TranslationStrings = {
  appName: 'Sahyog',
  tagline: 'Together Towards a Healthier Tomorrow.',
  hindiTagline: 'साथ मिलकर, नशा-मुक्त जीवन की ओर।',
  greeting: 'Welcome back, friend',
  worksOffline: 'Works offline',
  offlineModeNotice: 'Offline mode active — bundled guides, helplines, trackers, and your private local records continue working.',
  navTrail: 'Trail',
  navDiscover: 'Discover',
  navWellbeing: 'Wellbeing',
  navCare: 'Care',
  navUttarakhand: 'Uttarakhand',
  getHelpShort: 'Get Help',
  emergencyLine: EMERGENCY_WORDING.en,
  dailySupportMessage:
    'Every small, honest step toward learning, calm, or human connection counts. Move at your own pace without pressure.',
  stealthAppName: 'Daily Routine',
};

const HI: TranslationStrings = {
  appName: 'सहयोग (Sahyog)',
  tagline: 'साथ मिलकर, नशा-मुक्त जीवन की ओर।',
  hindiTagline: 'Together Towards a Healthier Tomorrow.',
  greeting: 'नमस्ते मित्र, आपका स्वागत है',
  worksOffline: 'ऑफ़लाइन उपलब्ध',
  offlineModeNotice: 'ऑफ़लाइन मोड सक्रिय है — मुख्य गाइड, हेल्पलाइन, ट्रैकर और आपके निजी रिकॉर्ड इस डिवाइस पर सुरक्षित चल रहे हैं।',
  navTrail: 'सफर',
  navDiscover: 'सीखें',
  navWellbeing: 'स्वास्थ्य',
  navCare: 'सहायता',
  navUttarakhand: 'उत्तराखंड',
  getHelpShort: 'सहायता लें',
  emergencyLine: EMERGENCY_WORDING.hi,
  dailySupportMessage:
    'सीखने, शांत रहने या किसी अपने से बात करने का हर छोटा कदम मायने रखता है। बिना किसी दबाव के अपनी गति से आगे बढ़ें।',
  stealthAppName: 'दैनिक नोट्स',
};

const GARHWALI: TranslationStrings = {
  appName: 'सहयोग (Sahyog)',
  tagline: 'दगड़ा मिलीक, नशा-मुक्त उत्तराखंड की ओर।',
  hindiTagline: 'Together Towards a Healthier Tomorrow.',
  greeting: 'नमस्कार दगड़िया, स्वागत छ',
  worksOffline: 'ऑफ़लाइन चलद',
  offlineModeNotice: 'ऑफ़लाइन मोड चालू छ — गाइड, हेल्पलाइन अर तुमार निजी जानकारी बिना इंटरनेट काम करणी छ।',
  navTrail: 'बाटो',
  navDiscover: 'सीखा',
  navWellbeing: 'मन-तन',
  navCare: 'मदद',
  navUttarakhand: 'उत्तराखंड',
  getHelpShort: 'मदद ल्या',
  emergencyLine: EMERGENCY_WORDING.garhwali,
  dailySupportMessage:
    'हर नानू कदम महत्वपूर्ण छ। बिना झिझक अपण हिसाब से आगे बढ़ा — मदद हमेशा उपलब्ध छ।',
  stealthAppName: 'दैनिक डायरी',
};

const KUMAONI: TranslationStrings = {
  appName: 'सहयोग (Sahyog)',
  tagline: 'दगड़ै मिलीक, नशा-मुक्त जीवन की ओर।',
  hindiTagline: 'Together Towards a Healthier Tomorrow.',
  greeting: 'पैलाग / नमस्कार दगड़िया',
  worksOffline: 'ऑफ़लाइन चलछ',
  offlineModeNotice: 'ऑफ़लाइन मोड सक्रिय छ — जरूरी जानकारी, हेल्पलाइन और तुमार निजी रिकॉर्ड बिना इंटरनेट काम करणां छन।',
  navTrail: 'बाट',
  navDiscover: 'सिखा',
  navWellbeing: 'सुख-शांति',
  navCare: 'मदद',
  navUttarakhand: 'उत्तराखंड',
  getHelpShort: 'मदद लिया',
  emergencyLine: EMERGENCY_WORDING.kumaoni,
  dailySupportMessage:
    'हर नानो सकारात्मक कदम मायने रखछ। बिना शर्म अपण गति से आगे बढ़िया — सहयोग दगड़ै छ।',
  stealthAppName: 'दैनिक नोट्स',
};

export function getTranslations(lang: LanguageCode): TranslationStrings {
  switch (lang) {
    case 'hi':
      return HI;
    case 'garhwali':
      return GARHWALI;
    case 'kumaoni':
      return KUMAONI;
    default:
      return EN;
  }
}

export function getDisclaimer(lang: LanguageCode): string {
  return DISCLAIMER_TEXT[lang] ?? DISCLAIMER_TEXT.en;
}

export function isFallbackLanguage(lang: LanguageCode): boolean {
  return lang === 'garhwali' || lang === 'kumaoni';
}
