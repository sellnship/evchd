/**
 * Bilingual (English + simple Hindi) support.
 *
 * English lives at the site root (/...); Hindi lives under /hi/... mirroring the
 * same structure. Page chrome (nav, footer, toggle) and listing copy come from
 * the `ui` dictionary below. Article bodies come from the content collections,
 * filtered by their `lang` frontmatter (en at root, hi under <collection>/hi/).
 */

import { authors } from './data/types';

export type Lang = 'en' | 'hi';
export const defaultLang: Lang = 'en';
export const languages: Record<Lang, string> = { en: 'English', hi: 'हिंदी' };

/** UI strings. Hindi is deliberately simple, conversational (बोलचाल की हिंदी). */
export const ui = {
  en: {
    'nav.guides': 'Guides',
    'nav.blog': 'Blog',
    'nav.compare': 'Comparisons',
    'nav.calculators': 'Calculators',
    'nav.news': 'News',
    'nav.about': 'About',
    'nav.editorial': 'Editorial policy',
    'nav.contact': 'Contact',
    'nav.glossary': 'Glossary',
    'nav.home': 'Home',
    'nav.primary': 'Primary',
    'toggle.label': 'हिंदी',
    'toggle.aria': 'इस पेज को हिंदी में पढ़ें — read this page in Hindi',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'menu.dialog': 'Site menu',
    'a11y.skip': 'Skip to content',
    'a11y.footer': 'Footer',
    'related': 'Related',
    'nav.privacy': 'Privacy policy',
    'nav.terms': 'Terms of use',
    'nav.disclaimer': 'Disclaimer',
    'nav.authors': 'Authors',
    'footer.tagline': 'Local electric-mobility guidance for Chandigarh, Mohali and Panchkula.',
    'footer.bottom': '© {year} SellnShip Solutions Pvt. Ltd. · All rights reserved',
    'disclosure.group': 'EV Chandigarh is published by SellnShip Solutions Pvt. Ltd. Links to evchandigarh.com (prices & booking) go to a related business in the same group.',
    'disclosure.short': 'evchandigarh.com and our WhatsApp line are run by a related business in the same group as this site.',
    'article.independence': "Editorial note — no vehicles are sold on this site. We explain the rules and the numbers; prices and bookings are handled by evchandigarh.com, a related business in the same group.",
    'cookie.text': 'We use cookies for analytics and, in future, ads. See our',
    'cookie.link': 'Privacy policy',
    'cookie.ok': 'OK',
    'cookie.aria': 'Cookie notice',
    'author.by': 'By',
    'author.articles': 'Articles by',
    'cta.heading': 'Done reading? Ready to buy?',
    'cta.body': "Nothing is sold on this site. For current prices or a test ride, evchandigarh.com — a related business in the same group — can help. Or work out your own numbers first.",
    'cta.prices': 'See prices & book on evchandigarh.com',
    'cta.whatsapp': 'Ask on WhatsApp',
    'cta.whatsappAria': 'Ask on WhatsApp — chat with EV Chandigarh (opens WhatsApp in a new tab)',
    'cta.calculator': 'Run the numbers',
  },
  hi: {
    'nav.guides': 'गाइड',
    'nav.blog': 'ब्लॉग',
    'nav.compare': 'तुलना',
    'nav.calculators': 'कैलकुलेटर',
    'nav.news': 'खबरें',
    'nav.about': 'हमारे बारे में',
    'nav.editorial': 'संपादकीय नीति',
    'nav.contact': 'संपर्क',
    'nav.glossary': 'शब्दावली',
    'nav.home': 'होम',
    'nav.primary': 'मुख्य',
    'toggle.label': 'EN',
    'toggle.aria': 'Read this page in English — इस पेज को अंग्रेज़ी में पढ़ें',
    'menu.open': 'मेन्यू खोलें',
    'menu.close': 'मेन्यू बंद करें',
    'menu.dialog': 'साइट मेन्यू',
    'a11y.skip': 'मुख्य सामग्री पर जाएँ',
    'a11y.footer': 'फ़ुटर',
    'related': 'संबंधित',
    'nav.privacy': 'प्राइवेसी पॉलिसी',
    'nav.terms': 'उपयोग की शर्तें',
    'nav.disclaimer': 'अस्वीकरण',
    'nav.authors': 'लेखक',
    'footer.tagline': 'Chandigarh, Mohali और Panchkula के लिए लोकल EV जानकारी।',
    'footer.bottom': '© {year} SellnShip Solutions Pvt. Ltd. · सर्वाधिकार सुरक्षित',
    'disclosure.group': 'EV Chandigarh को SellnShip Solutions Pvt. Ltd. प्रकाशित करती है। evchandigarh.com (कीमतें और बुकिंग) के लिंक उसी ग्रुप के एक संबंधित बिज़नेस पर जाते हैं।',
    'disclosure.short': 'evchandigarh.com और हमारी WhatsApp लाइन इसी ग्रुप का एक संबंधित बिज़नेस चलाता है।',
    'article.independence': 'संपादकीय नोट — इस साइट पर कोई गाड़ी नहीं बिकती। हम नियम और हिसाब समझाते हैं; कीमतें और बुकिंग evchandigarh.com संभालता है, जो इसी ग्रुप का एक संबंधित बिज़नेस है।',
    'cookie.text': 'हम एनालिटिक्स और आगे चलकर विज्ञापनों के लिए कुकीज़ इस्तेमाल करते हैं। देखें हमारी',
    'cookie.link': 'प्राइवेसी पॉलिसी',
    'cookie.ok': 'ठीक है',
    'cookie.aria': 'कुकी सूचना',
    'author.by': 'लेखक',
    'author.articles': 'के लेख —',
    'cta.heading': 'पढ़ लिया? खरीदने के लिए तैयार हैं?',
    'cta.body': 'इस साइट पर कुछ नहीं बिकता। ताज़ा कीमत या टेस्ट राइड के लिए evchandigarh.com — इसी ग्रुप का एक संबंधित बिज़नेस — मदद कर सकता है। या पहले अपना हिसाब लगाएँ।',
    'cta.prices': 'कीमतें देखें — evchandigarh.com पर',
    'cta.whatsapp': 'WhatsApp पर पूछें',
    'cta.whatsappAria': 'WhatsApp पर पूछें — EV Chandigarh से बात करें (नए टैब में WhatsApp खुलेगा)',
    'cta.calculator': 'अपना हिसाब लगाएँ',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui.en as Record<string, string>)[key];
  };
}

/** Normalise a pathname (drop a trailing slash, except root). */
const norm = (p: string): string => (p !== '/' && p.endsWith('/') ? p.replace(/\/+$/, '') : p);

/** Which language does this URL belong to? Anything under /hi is Hindi. */
export function getLangFromUrl(url: URL): Lang {
  const p = norm(url.pathname);
  return p === '/hi' || p.startsWith('/hi/') ? 'hi' : 'en';
}

/** The English-root equivalent of any pathname (strips a leading /hi). */
export function toEnPath(pathname: string): string {
  const p = norm(pathname);
  if (p === '/hi') return '/';
  if (p.startsWith('/hi/')) return p.slice(3) || '/';
  return p;
}

/** The Hindi equivalent of any pathname (prefixes /hi). */
export function toHiPath(pathname: string): string {
  const en = toEnPath(pathname);
  return en === '/' ? '/hi/' : '/hi' + en;
}

/** Localise an English-root path (e.g. '/guides') for the given language. */
export function localizePath(path: string, lang: Lang): string {
  return lang === 'hi' ? toHiPath(path) : norm(path);
}

/** The counterpart-language URL for the current page (for the toggle + hreflang). */
export function counterpartPath(pathname: string, lang: Lang): string {
  return lang === 'hi' ? toEnPath(pathname) : toHiPath(pathname);
}

/* ---------------------------------------------------------------------------
 * WhatsApp CTA — single source of truth for every WhatsApp link on the site.
 * Number comes from authors.json (country code, no +/spaces/dashes), and the
 * pre-filled message is language-correct and percent-encoded so Devanagari
 * arrives intact. Falls back to the .com site if the number isn't set.
 * ------------------------------------------------------------------------- */
const WA_DIGITS = String(authors.publisher.whatsapp || '').replace(/\D/g, '');
const WA_MESSAGE: Record<Lang, string> = {
  en: "Hi, I read your guide on EV Chandigarh and I'd like to know more about electric scooters.",
  hi: 'नमस्ते EV Chandigarh, मैंने आपकी गाइड पढ़ी — इलेक्ट्रिक स्कूटर के बारे में और जानकारी चाहिए।',
};

/** rel for outbound links to the related sales business (evchandigarh.com, WhatsApp). */
export const SALES_REL = 'nofollow noopener';

/** Build the canonical WhatsApp deep link for the given page language. */
export function whatsappHref(lang: Lang = defaultLang): string {
  if (WA_DIGITS.length < 8) return 'https://evchandigarh.com';
  const msg = WA_MESSAGE[lang] ?? WA_MESSAGE.en;
  return `https://wa.me/${WA_DIGITS}?text=${encodeURIComponent(msg)}`;
}
