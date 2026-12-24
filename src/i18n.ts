// Languages. Every page exists in English at /<path> and in Hebrew at /he/<path> (right-to-left).
// The header's HE / EN switch, <html lang/dir> and the hreflang links all derive from the URL.

export type Lang = 'en' | 'he';

export const langOf = (path: string): Lang => (path === '/he/' || path.startsWith('/he/') ? 'he' : 'en');

/** '/he/projects/' → '/projects/'; '/projects/' → '/projects/'. */
export const basePath = (path: string) => (langOf(path) === 'he' ? path.slice(3) || '/' : path);

/** The same page in `lang`: localePath('/projects/', 'he') → '/he/projects/'. */
export const localePath = (path: string, lang: Lang) => {
  const base = basePath(path);
  return lang === 'he' ? `/he${base}` : base;
};

export const otherLang = (lang: Lang): Lang => (lang === 'he' ? 'en' : 'he');

/** Pick the string for `lang` from an { en, he } pair. */
export const tr = <T>(lang: Lang, pair: { en: T; he: T }): T => pair[lang];

/** Strings shared by the header, footer and several pages. */
export const UI = {
  en: {
    nav: { projects: 'projects', expertise: 'expertise', studio: 'studio', career: 'careers', contact: 'contact' },
    switchLabel: 'עב',
    switchAria: ' — עברית, Hebrew version of this page',
    skip: 'Skip to content',
    menu: 'Menu',
    footer: {
      navigate: 'Navigate', expertise: 'Expertise', connect: 'Connect',
      home: 'Home', projects: 'Projects', studio: 'Studio', career: 'Careers', contact: 'Contact',
      cookies: 'Cookie Policy', accessibility: 'Accessibility', cookieSettings: 'Cookie settings', email: 'Email',
      tagline: 'Architects Firm',
    },
    arrow: '→',
    back: '←',
    home: 'Home',
  },
  he: {
    nav: { projects: 'פרויקטים', expertise: 'תחומים', studio: 'הסטודיו', career: 'קריירה', contact: 'צור קשר' },
    switchLabel: 'EN',
    switchAria: ' — English, English version of this page',
    skip: 'דלגו לתוכן',
    menu: 'תפריט',
    footer: {
      navigate: 'ניווט', expertise: 'תחומים', connect: 'קשר',
      home: 'דף הבית', projects: 'פרויקטים', studio: 'הסטודיו', career: 'קריירה', contact: 'צור קשר',
      cookies: 'מדיניות עוגיות ופרטיות', accessibility: 'הצהרת נגישות', cookieSettings: 'הגדרות עוגיות', email: 'אימייל',
      tagline: 'משרד אדריכלים',
    },
    arrow: '←',
    back: '→',
    home: 'דף הבית',
  },
} as const;

/** Project types and statuses as shown in Hebrew. The data keeps the English values (filters, GA4 events). */
export const TYPE_HE: Record<string, string> = {
  'Private Houses': 'בתים פרטיים',
  'Residential': 'מגורים',
  'Offices': 'משרדים',
  'Hospitality': 'מלונאות',
  'Masterplan': 'תכניות מתאר',
};
export const STATUS_HE: Record<string, string> = {
  'Idea': 'רעיון',
  'In Progress': 'בתכנון',
  'Construction': 'בביצוע',
  'Complete': 'הושלם',
};
export const typeLabel = (type: string, lang: Lang) => (lang === 'he' ? TYPE_HE[type] ?? type : type);
export const statusLabel = (status: string, lang: Lang) => (lang === 'he' ? STATUS_HE[status] ?? status : status);
