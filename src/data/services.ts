// Expertise pages ("תחומים"): /services/<slug>/ in English, /he/services/<slug>/ in Hebrew, plus the index /services/.
// Positioning (owner, 2026-12-05): a studio for dense, multi-storey building — residential, mixed-use and commercial,
// offices, urban renewal, hospitality. National, not tied to one city; no single client type.
// Projects are named with what the site already shows, plus the number of units at most (not yet marketed).
// Service pages, EN + HE (live from 24.12.2026).
import type { Lang } from '../i18n';

export interface ServiceText {
  /** <title> */
  title: string;
  /** Meta description, 50–170 characters. */
  description: string;
  eyebrow: string;
  h1: string;
  /** Short name for links, the footer and the index. */
  name: string;
  /** One line for the index page. */
  summary: string;
  intro: string;
  sections: { label: string; paras: string[] }[];
  stagesLabel: string;
  stages: { name: string; text: string }[];
  projectsLabel: string;
  /** Project slug → one short line (name, type, units). */
  projects: { slug: string; text: string }[];
  faqLabel: string;
  faq: { q: string; a: string }[];
}

export interface Service {
  slug: string;
  updated: string;
  en: ServiceText;
  he: ServiceText;
}

export const servicePath = (slug: string, lang: Lang) => (lang === 'he' ? `/he/services/${slug}/` : `/services/${slug}/`);

// Stage lists confirmed by the owner, 24.12.2026.

const STUDIO_EN = 'Bellish Architects was founded in 2020 by architect Tomer Bellish and urban planner Jenine Bellish, and works from two offices: in the north, in Tiberias, and in the centre, on the Tel Aviv border.';
const STUDIO_HE = 'בליש אדריכלים נוסד ב-2020 על ידי האדריכל תומר בליש ומתכננת הערים ג׳נין בליש, ופועל משני משרדים: בצפון, בטבריה, ובמרכז, בגבול תל אביב.';

const STAGES_EN = {
  feasibility: { name: 'Feasibility', text: 'Massing studies and area calculations that show what a site can hold before anyone commits to it.' },
  zoning: { name: 'Zoning and statutory planning', text: 'Reading the plan that applies (תב״ע), and preparing changes or new plans when a project needs them.' },
  permit: { name: 'Building permit', text: 'Permit drawings, and coordination with the planning committee and the consultants.' },
  design: { name: 'Detailed design', text: 'Plans, facades, materials and details, developed with models and drawings.' },
  supervision: { name: 'Site supervision', text: 'Architectural supervision during construction, so the finished building is true to the design.' },
};
const STAGES_HE = {
  feasibility: { name: 'בדיקת היתכנות', text: 'בדיקות נפחים וחישובי שטחים שמראים מה המגרש יכול להכיל, לפני שמישהו מתחייב אליו.' },
  zoning: { name: 'תכנון סטטוטורי ותב״ע', text: 'ניתוח התוכנית החלה על המגרש, והכנת שינויים או תוכניות חדשות כשהפרויקט צריך אותם.' },
  permit: { name: 'היתר בנייה', text: 'תוכניות להיתר, ותיאום מול ועדות התכנון והיועצים.' },
  design: { name: 'תכנון מפורט', text: 'תוכניות, חזיתות, חומרים ופרטים, בעבודה עם מודלים ושרטוטים.' },
  supervision: { name: 'פיקוח עליון', text: 'ליווי אדריכלי בזמן הביצוע, כדי שהבניין הגמור יהיה נאמן לתכנון.' },
};

export const services: Service[] = [
  // ───────────────────────────────────────────── Residential buildings (בנייה רוויה)
  {
    slug: 'residential-buildings',
    updated: '2026-12-05',
    en: {
      title: 'Residential Building Architects — Multi-Storey Housing | Bellish Architects',
      description: 'Bellish Architects designs multi-storey residential buildings across Israel: apartment buildings, housing schemes and residential towers, from feasibility to site.',
      eyebrow: 'Expertise — Residential buildings',
      h1: 'residential buildings',
      name: 'Residential buildings',
      summary: 'Multi-storey apartment buildings and housing schemes.',
      intro: 'We design multi-storey residential buildings — apartment buildings and housing schemes where density, daily life and the city have to work together.',
      sections: [
        {
          label: 'Density, done well',
          paras: [
            'Dense housing is where architecture touches the most people every day. A residential building has to deliver the number of units a plan allows and a project needs, and still give every apartment light, air, a view and a sense of home. We treat these as one problem, not a trade-off: the massing, the core, the apartment layouts and the facade are worked out together from the first sketch.',
            'At street level, a residential building is also a piece of the city. Entrances, lobbies, the ground floor and the open space around the building decide how it meets its neighbours. We design them with the same care as the apartments above.',
          ],
        },
        {
          label: 'Planning and architecture together',
          paras: [
            STUDIO_EN + ' Having an architect and an urban planner in one studio means the statutory side of a project — what the plan allows today, and what it could allow — is part of the design conversation from day one, not a separate report that arrives later.',
            'We work across Israel, on projects of different sizes and for different kinds of clients. What they share is an ambition for buildings that last.',
          ],
        },
      ],
      stagesLabel: 'What we do at each stage',
      stages: [STAGES_EN.feasibility, STAGES_EN.zoning, STAGES_EN.permit, STAGES_EN.design, STAGES_EN.supervision],
      projectsLabel: 'Selected residential projects',
      projects: [
        { slug: 'wingate-10', text: 'Two residential buildings, 53 apartments.' },
        { slug: 'tel-hai-3', text: 'A residential building of 18 apartments beside a historic house designated for preservation.' },
      ],
      faqLabel: 'Questions',
      faq: [
        { q: 'Do you design multi-storey residential buildings?', a: 'Yes. Apartment buildings and housing schemes are at the core of our work, from feasibility and zoning through the building permit, detailed design and site supervision. Current projects include Wingate 10 (53 apartments) and Tel Hai 3 (18 apartments).' },
        { q: 'Where in Israel do you work?', a: 'Across the country. The studio has two offices — in the north, in Tiberias, and in the centre, on the Tel Aviv border.' },
        { q: 'Can you check what a site allows before we commit to it?', a: 'Yes. A feasibility study — what the plan allows, how many units fit and how a building could sit on the site — is often the first thing we prepare.' },
        { q: 'Do you handle zoning changes (תב״ע)?', a: 'Yes. The studio was founded by an architect and an urban planner, so statutory planning is done in-house, side by side with the architectural design.' },
      ],
    },
    he: {
      title: 'אדריכלים לבנייה רוויה ובנייני מגורים | בליש אדריכלים',
      description: 'בליש אדריכלים מתכננים בנייני מגורים ובנייה רוויה בכל הארץ: בנייני דירות, מתחמי מגורים ומגדלים, מבדיקת היתכנות ועד פיקוח.',
      eyebrow: 'תחומים — בנייני מגורים',
      h1: 'בנייני מגורים ובנייה רוויה',
      name: 'בנייני מגורים',
      summary: 'בנייני דירות רב-קומתיים ומתחמי מגורים.',
      intro: 'אנחנו מתכננים בנייני מגורים רב-קומתיים — בנייני דירות ומתחמי מגורים שבהם הצפיפות, החיים היומיומיים והעיר צריכים לעבוד יחד.',
      sections: [
        {
          label: 'צפיפות, נכון',
          paras: [
            'בנייה רוויה היא המקום שבו האדריכלות נוגעת בהכי הרבה אנשים בכל יום. בניין מגורים צריך לספק את מספר יחידות הדיור שהתוכנית מתירה ושהפרויקט צריך, ועדיין לתת לכל דירה אור, אוויר, נוף ותחושת בית. אנחנו מתייחסים לזה כבעיה אחת ולא כפשרה: הנפח, הגרעין, תכנון הדירות והחזית נפתרים יחד מהסקיצה הראשונה.',
            'בגובה הרחוב, בניין מגורים הוא גם חלק מהעיר. הכניסות, הלובי, קומת הקרקע והשטח הפתוח סביב הבניין קובעים איך הוא פוגש את השכנים שלו. אנחנו מתכננים אותם באותה הקפדה כמו את הדירות שמעליהם.',
          ],
        },
        {
          label: 'תכנון ואדריכלות יחד',
          paras: [
            STUDIO_HE + ' אדריכל ומתכננת ערים באותו משרד פירושם שהצד הסטטוטורי של הפרויקט — מה התוכנית מתירה היום, ומה היא יכולה להתיר — הוא חלק משיחת התכנון כבר מהיום הראשון, ולא דוח נפרד שמגיע אחר כך.',
            'אנחנו עובדים בכל הארץ, בפרויקטים בגדלים שונים ועם לקוחות מסוגים שונים. המשותף להם הוא השאיפה לבניינים שיחזיקו מעמד לאורך שנים.',
          ],
        },
      ],
      stagesLabel: 'מה אנחנו עושים בכל שלב',
      stages: [STAGES_HE.feasibility, STAGES_HE.zoning, STAGES_HE.permit, STAGES_HE.design, STAGES_HE.supervision],
      projectsLabel: 'פרויקטים נבחרים',
      projects: [
        { slug: 'wingate-10', text: 'שני בנייני מגורים, 53 יחידות דיור.' },
        { slug: 'tel-hai-3', text: 'בניין מגורים של 18 יחידות דיור, לצד בית היסטורי המיועד לשימור.' },
      ],
      faqLabel: 'שאלות',
      faq: [
        { q: 'האם אתם מתכננים בנייה רוויה ובנייני מגורים רב-קומתיים?', a: 'כן. בנייני דירות ומתחמי מגורים הם לב העבודה שלנו, מבדיקת היתכנות ותב״ע, דרך היתר בנייה ותכנון מפורט ועד פיקוח עליון. בין הפרויקטים הנוכחיים: Wingate 10 (53 יח״ד) ו-Tel Hai 3 (18 יח״ד).' },
        { q: 'באילו אזורים בארץ אתם עובדים?', a: 'בכל הארץ. למשרד שני סניפים — בצפון, בטבריה, ובמרכז, בגבול תל אביב.' },
        { q: 'אפשר לבדוק מה המגרש מאפשר לפני שמתחייבים?', a: 'כן. בדיקת היתכנות — מה התוכנית מתירה, כמה יחידות דיור נכנסות ואיך בניין יכול לשבת על המגרש — היא לעיתים קרובות הדבר הראשון שאנחנו מכינים.' },
        { q: 'האם אתם מטפלים בשינויי תב״ע?', a: 'כן. המשרד נוסד על ידי אדריכל ומתכננת ערים, ולכן התכנון הסטטוטורי נעשה בתוך המשרד, לצד התכנון האדריכלי.' },
      ],
    },
  },

  // ───────────────────────────────────────────── Mixed-use & commercial
  {
    slug: 'mixed-use',
    updated: '2026-12-05',
    en: {
      title: 'Mixed-Use & Commercial Architecture | Bellish Architects',
      description: 'Bellish Architects designs mixed-use and commercial buildings in Israel: retail at street level, offices or homes above, and buildings that bring life to the street.',
      eyebrow: 'Expertise — Mixed-use & commercial',
      h1: 'mixed-use & commercial',
      name: 'Mixed-use & commercial',
      summary: 'Retail, offices and housing in one building.',
      intro: 'We design mixed-use and commercial buildings: retail at street level, offices or homes above, and buildings that make the street around them busier and better.',
      sections: [
        {
          label: 'More than one use, one building',
          paras: [
            'A mixed-use building serves several audiences at once: the people who live or work upstairs, the shops and their customers, and everyone who walks past. Each needs its own entrance, its own way through the building and its own services — and the whole still has to read as one calm, clear building.',
            'We design the ground floor as part of the city: open, active frontages that invite people in, and a clear line between public and private. The upper floors are planned to stay flexible, so the building can adapt as its tenants and the city change.',
          ],
        },
        {
          label: 'Where planning decides the building',
          paras: [
            'On mixed-use sites, the land uses a plan allows — and in what proportion — decide what can go where before any design begins. ' + STUDIO_EN + ' With planning and architecture in one studio, we can test the mix of uses for a site early, and shape the building around the answer.',
          ],
        },
      ],
      stagesLabel: 'What we do at each stage',
      stages: [
        { name: 'Feasibility and mix', text: 'Which uses a site and its plan allow — retail, offices, housing — how much of each, and how they stack.' },
        STAGES_EN.zoning, STAGES_EN.permit,
        { name: 'Detailed design', text: 'Cores and circulation, separate entrances for each use, servicing, parking, facades and materials.' },
        STAGES_EN.supervision,
      ],
      projectsLabel: 'Selected projects',
      projects: [
        { slug: 'p-office', text: 'A commercial and office building: shops at street level, offices above.' },
        { slug: 'g-hotel', text: 'A 40-room boutique hotel inside a historic building.' },
      ],
      faqLabel: 'Questions',
      faq: [
        { q: 'Do you design mixed-use buildings?', a: 'Yes — buildings that combine retail, offices, housing or hospitality. P Office, for example, combines a retail ground floor with offices on the upper levels.' },
        { q: 'Can you check which uses a site allows?', a: 'Yes. With an urban planner in the studio, we read the plan for a site and show which mix of uses and how much floor area it supports, before design begins.' },
        { q: 'Where do you work?', a: 'Across Israel, from our offices in the north (Tiberias) and in the centre (on the Tel Aviv border).' },
      ],
    },
    he: {
      title: 'אדריכלים לעירוב שימושים ומסחר | בליש אדריכלים',
      description: 'בליש אדריכלים מתכננים בנייני עירוב שימושים ומסחר בישראל: מסחר בגובה הרחוב, משרדים או מגורים מעליו, ובניינים שמכניסים חיים לרחוב.',
      eyebrow: 'תחומים — עירוב שימושים ומסחר',
      h1: 'עירוב שימושים ומסחר',
      name: 'עירוב שימושים ומסחר',
      summary: 'מסחר, משרדים ומגורים בבניין אחד.',
      intro: 'אנחנו מתכננים בנייני עירוב שימושים ומסחר: מסחר בגובה הרחוב, משרדים או מגורים מעליו, ובניינים שהופכים את הרחוב שסביבם לפעיל וטוב יותר.',
      sections: [
        {
          label: 'כמה שימושים, בניין אחד',
          paras: [
            'בניין בעירוב שימושים משרת כמה קהלים בבת אחת: מי שגר או עובד בקומות העליונות, החנויות והלקוחות שלהן, וכל מי שעובר ברחוב. לכל אחד מהם צריכה להיות כניסה משלו, דרך משלו בתוך הבניין ושירותים משלו — והכול עדיין צריך להיקרא כבניין אחד, רגוע וברור.',
            'אנחנו מתכננים את קומת הקרקע כחלק מהעיר: חזיתות פתוחות ופעילות שמזמינות פנימה, וקו ברור בין הציבורי לפרטי. הקומות העליונות מתוכננות להישאר גמישות, כדי שהבניין יוכל להשתנות יחד עם השוכרים ועם העיר.',
          ],
        },
        {
          label: 'כשהתכנון קובע את הבניין',
          paras: [
            'במגרשים בעירוב שימושים, השימושים שהתוכנית מתירה — ובאיזה היקף — קובעים מה ייכנס לאן עוד לפני שמתחילים לתכנן. ' + STUDIO_HE + ' עם תכנון ואדריכלות באותו משרד, אנחנו יכולים לבדוק את תמהיל השימושים מוקדם, ולעצב את הבניין סביב התשובה.',
          ],
        },
      ],
      stagesLabel: 'מה אנחנו עושים בכל שלב',
      stages: [
        { name: 'היתכנות ותמהיל', text: 'אילו שימושים המגרש והתוכנית מתירים — מסחר, משרדים, מגורים — כמה מכל אחד, ואיך הם נערמים זה על זה.' },
        STAGES_HE.zoning, STAGES_HE.permit,
        { name: 'תכנון מפורט', text: 'גרעינים ותנועה, כניסות נפרדות לכל שימוש, שירותים, חניה, חזיתות וחומרים.' },
        STAGES_HE.supervision,
      ],
      projectsLabel: 'פרויקטים נבחרים',
      projects: [
        { slug: 'p-office', text: 'בניין מסחר ומשרדים: חנויות בגובה הרחוב, משרדים מעליהן.' },
        { slug: 'g-hotel', text: 'מלון בוטיק של 40 חדרים בתוך מבנה היסטורי.' },
      ],
      faqLabel: 'שאלות',
      faq: [
        { q: 'האם אתם מתכננים בניינים בעירוב שימושים?', a: 'כן — בניינים שמשלבים מסחר, משרדים, מגורים או מלונאות. P Office, למשל, משלב קומת קרקע מסחרית עם משרדים בקומות העליונות.' },
        { q: 'אפשר לבדוק אילו שימושים המגרש מתיר?', a: 'כן. עם מתכננת ערים במשרד, אנחנו קוראים את התוכנית החלה על המגרש ומראים איזה תמהיל שימושים וכמה שטח היא מאפשרת, לפני שמתחילים לתכנן.' },
        { q: 'באילו אזורים אתם עובדים?', a: 'בכל הארץ, מהמשרדים שלנו בצפון (טבריה) ובמרכז (בגבול תל אביב).' },
      ],
    },
  },

  // ───────────────────────────────────────────── Offices
  {
    slug: 'offices',
    updated: '2026-12-05',
    en: {
      title: 'Office Building Architects | Bellish Architects',
      description: 'Bellish Architects designs office buildings in Israel: flexible, well-lit workspace, clear cores and a ground floor that connects the building to the city.',
      eyebrow: 'Expertise — Offices',
      h1: 'offices',
      name: 'Offices',
      summary: 'Office buildings with flexible, well-lit floors.',
      intro: 'We design office buildings: flexible, well-lit floors that tenants can shape over time, and a ground floor that connects the building to the street.',
      sections: [
        {
          label: 'Floors that keep working',
          paras: [
            'An office building outlives its first tenants. We plan floor plates, cores and structure so a floor can be one open space today and several separate offices tomorrow, with daylight reaching deep into the plan and services that are easy to change.',
            'The entrance and the ground floor give an office building its address. Lobbies, shared spaces and, where the plan allows, shops or cafés at street level make the building part of the city instead of a closed box.',
          ],
        },
        {
          label: 'The studio',
          paras: [
            STUDIO_EN + ' We design office buildings on their own and as part of mixed-use schemes, and take them from feasibility and zoning through the permit to the building site.',
          ],
        },
      ],
      stagesLabel: 'What we do at each stage',
      stages: [STAGES_EN.feasibility, STAGES_EN.zoning, STAGES_EN.permit, STAGES_EN.design, STAGES_EN.supervision],
      projectsLabel: 'Selected projects',
      projects: [
        { slug: 'p-office', text: 'A commercial and office building: shops at street level, flexible offices above.' },
      ],
      faqLabel: 'Questions',
      faq: [
        { q: 'Do you design office buildings?', a: 'Yes, as stand-alone buildings and as part of mixed-use schemes — for example P Office, with shops at street level and offices above.' },
        { q: 'Can office floors be divided between tenants?', a: 'That is how we plan them: floor plates, cores and services are designed so a floor can be let as one space or divided into several offices.' },
        { q: 'Where do you work?', a: 'Across Israel, from our offices in the north (Tiberias) and in the centre (on the Tel Aviv border).' },
      ],
    },
    he: {
      title: 'אדריכלים לבנייני משרדים | בליש אדריכלים',
      description: 'בליש אדריכלים מתכננים בנייני משרדים בישראל: קומות גמישות ומוארות, גרעינים ברורים וקומת קרקע שמחברת את הבניין לעיר.',
      eyebrow: 'תחומים — משרדים',
      h1: 'משרדים',
      name: 'משרדים',
      summary: 'בנייני משרדים עם קומות גמישות ומוארות.',
      intro: 'אנחנו מתכננים בנייני משרדים: קומות גמישות ומוארות שהשוכרים יכולים לעצב לאורך זמן, וקומת קרקע שמחברת את הבניין לרחוב.',
      sections: [
        {
          label: 'קומות שממשיכות לעבוד',
          paras: [
            'בניין משרדים מחזיק מעמד יותר מהשוכרים הראשונים שלו. אנחנו מתכננים את הקומות, הגרעינים והקונסטרוקציה כך שקומה יכולה להיות היום חלל פתוח אחד ומחר כמה משרדים נפרדים, עם אור יום שחודר עמוק פנימה ומערכות שקל לשנות.',
            'הכניסה וקומת הקרקע הן הכתובת של בניין משרדים. לובי, מרחבים משותפים, ובמקום שהתוכנית מאפשרת — חנויות או בתי קפה בגובה הרחוב, הופכים את הבניין לחלק מהעיר ולא לקופסה סגורה.',
          ],
        },
        {
          label: 'הסטודיו',
          paras: [
            STUDIO_HE + ' אנחנו מתכננים בנייני משרדים כבניינים עצמאיים וכחלק מפרויקטים בעירוב שימושים, ומלווים אותם מבדיקת היתכנות ותב״ע, דרך ההיתר ועד אתר הבנייה.',
          ],
        },
      ],
      stagesLabel: 'מה אנחנו עושים בכל שלב',
      stages: [STAGES_HE.feasibility, STAGES_HE.zoning, STAGES_HE.permit, STAGES_HE.design, STAGES_HE.supervision],
      projectsLabel: 'פרויקטים נבחרים',
      projects: [
        { slug: 'p-office', text: 'בניין מסחר ומשרדים: חנויות בגובה הרחוב, משרדים גמישים מעליהן.' },
      ],
      faqLabel: 'שאלות',
      faq: [
        { q: 'האם אתם מתכננים בנייני משרדים?', a: 'כן, כבניינים עצמאיים וכחלק מפרויקטים בעירוב שימושים — למשל P Office, עם חנויות בגובה הרחוב ומשרדים מעליהן.' },
        { q: 'אפשר לחלק קומת משרדים בין כמה שוכרים?', a: 'כך אנחנו מתכננים אותן: הקומות, הגרעינים והמערכות מתוכננים כך שקומה יכולה להיות מושכרת כחלל אחד או להתחלק לכמה משרדים.' },
        { q: 'באילו אזורים אתם עובדים?', a: 'בכל הארץ, מהמשרדים שלנו בצפון (טבריה) ובמרכז (בגבול תל אביב).' },
      ],
    },
  },

  // ───────────────────────────────────────────── Urban renewal
  // Klil HaHoresh (on the live site since 13.12) is the urban renewal example; Tel Hai 3 shows building beside heritage.
  // Owner, 24.12.2026: say urban renewal and pinui binui only, not TAMA 38 (being replaced by local plans).
  {
    slug: 'urban-renewal',
    updated: '2026-12-05',
    en: {
      title: 'Urban Renewal and Pinui Binui Architects | Bellish Architects',
      description: 'Urban renewal architecture and planning in Israel: pinui binui, additions to existing buildings, densification and new buildings beside preserved ones.',
      eyebrow: 'Expertise — Urban renewal',
      h1: 'urban renewal',
      name: 'Urban renewal',
      summary: 'Pinui binui, additions and building in existing neighbourhoods.',
      intro: 'We design new buildings inside the existing city: replacing older buildings with new housing, adding to and rebuilding existing buildings, and building next to structures designated for preservation.',
      sections: [
        {
          label: 'Architecture and planning under one roof',
          paras: [
            'Urban renewal projects are decided as much by planning as by design. The number of units, the rights a plan grants and the process with residents and the planning committee shape the building long before a facade is drawn. ' + STUDIO_EN + ' On renewal projects, both disciplines work at the same table.',
          ],
        },
        {
          label: 'Old and new',
          paras: [
            'Renewal happens where people already live. A new building has to answer to its street, its neighbours and, often, to buildings worth keeping. We look for designs that add density and quality without erasing what makes a place recognisable — keeping old and new legible, side by side.',
          ],
        },
      ],
      stagesLabel: 'What we do',
      stages: [
        { name: 'Strengthening and addition', text: 'Adding floors and apartments to existing buildings, and demolition and rebuilding, under the local plans that apply.' },
        { name: 'Pinui binui', text: 'Replacing older buildings, or groups of buildings, with new residential schemes — including the statutory planning these projects need.' },
        { name: 'Densification', text: 'New residential buildings on plots in existing neighbourhoods.' },
        { name: 'Building beside heritage', text: 'New buildings next to, or above, structures designated for preservation.' },
        { name: 'Urban planning and master plans', text: 'Statutory plans and master plans for sites and neighbourhoods.' },
      ],
      projectsLabel: 'Related projects',
      projects: [
        { slug: 'klil-hahoresh', text: 'An urban renewal plan in Migdal HaEmek: 28 homes replaced by about 226 apartments, with commerce and public space.' },
        { slug: 'tel-hai-3', text: 'A residential building of 18 apartments beside a historic house designated for preservation.' },
        { slug: 'wingate-10', text: 'Two residential buildings, 53 apartments.' },
      ],
      faqLabel: 'Questions',
      faq: [
        { q: 'Do you design urban renewal and pinui binui projects?', a: 'Yes. We offer architecture and statutory planning for strengthening-and-addition, demolition-and-rebuild and pinui binui projects.' },
        { q: 'Can you design a new building next to a preserved one?', a: 'Yes. Tel Hai 3, a residential building of 18 apartments, stands beside a historic house designated for preservation and keeps the two periods clearly distinct.' },
        { q: 'Do you prepare urban plans and master plans?', a: 'Yes. Alongside buildings, the studio prepares statutory and master plans, led by urban planner Jenine Bellish.' },
        { q: 'Where do you work?', a: 'Across Israel, from our offices in the north (Tiberias) and in the centre (on the Tel Aviv border).' },
      ],
    },
    he: {
      title: 'אדריכלים להתחדשות עירונית ופינוי בינוי | בליש אדריכלים',
      description: 'אדריכלות ותכנון להתחדשות עירונית בישראל: פינוי בינוי, תוספות לבניינים קיימים, ציפוף בשכונות קיימות ובנייה חדשה לצד מבנים לשימור.',
      eyebrow: 'תחומים — התחדשות עירונית',
      h1: 'התחדשות עירונית',
      name: 'התחדשות עירונית',
      summary: 'פינוי בינוי, תוספות ובנייה בשכונות קיימות.',
      intro: 'אנחנו מתכננים בניינים חדשים בתוך העיר הקיימת: החלפת בניינים ישנים במגורים חדשים, תוספות ובנייה מחדש של בניינים קיימים, ובנייה לצד מבנים המיועדים לשימור.',
      sections: [
        {
          label: 'אדריכלות ותכנון תחת קורת גג אחת',
          paras: [
            'פרויקטים של התחדשות עירונית מוכרעים בתכנון לא פחות מאשר בעיצוב. מספר יחידות הדיור, הזכויות שהתוכנית מעניקה והתהליך מול הדיירים וועדות התכנון מעצבים את הבניין הרבה לפני ששרטטו חזית. ' + STUDIO_HE + ' בפרויקטים של התחדשות, שני התחומים עובדים סביב אותו שולחן.',
          ],
        },
        {
          label: 'ישן וחדש',
          paras: [
            'התחדשות קורית במקום שבו אנשים כבר גרים. בניין חדש צריך לענות לרחוב שלו, לשכנים שלו, ולעיתים קרובות גם לבניינים ששווה לשמור. אנחנו מחפשים תכנון שמוסיף צפיפות ואיכות בלי למחוק את מה שהופך מקום למוכר — כך שהישן והחדש נשארים קריאים, זה לצד זה.',
          ],
        },
      ],
      stagesLabel: 'מה אנחנו עושים',
      stages: [
        { name: 'חיזוק ותוספת', text: 'תוספת קומות ודירות לבניינים קיימים, והריסה ובנייה מחדש, במסגרת התוכניות המקומיות החלות.' },
        { name: 'פינוי בינוי', text: 'החלפת בניינים ישנים, או מתחמים, בפרויקטים חדשים של מגורים — כולל התכנון הסטטוטורי שהפרויקטים האלה דורשים.' },
        { name: 'ציפוף', text: 'בנייני מגורים חדשים על מגרשים בשכונות קיימות.' },
        { name: 'בנייה לצד מורשת', text: 'בניינים חדשים ליד מבנים לשימור או מעליהם.' },
        { name: 'תכנון עירוני ותוכניות אב', text: 'תוכניות סטטוטוריות ותוכניות אב למגרשים ולשכונות.' },
      ],
      projectsLabel: 'פרויקטים קשורים',
      projects: [
        { slug: 'klil-hahoresh', text: 'תכנית התחדשות עירונית במגדל העמק: 28 דירות מתחלפות בכ-226 דירות חדשות, עם מסחר ושטחי ציבור.' },
        { slug: 'tel-hai-3', text: 'בניין מגורים של 18 יחידות דיור, לצד בית היסטורי המיועד לשימור.' },
        { slug: 'wingate-10', text: 'שני בנייני מגורים, 53 יחידות דיור.' },
      ],
      faqLabel: 'שאלות',
      faq: [
        { q: 'האם אתם מתכננים פרויקטים של התחדשות עירונית ופינוי בינוי?', a: 'כן. אנחנו מציעים אדריכלות ותכנון סטטוטורי לפרויקטים של חיזוק ותוספת, הריסה ובנייה מחדש ופינוי בינוי.' },
        { q: 'אפשר לתכנן בניין חדש ליד מבנה לשימור?', a: 'כן. Tel Hai 3, בניין מגורים של 18 יח״ד, עומד לצד בית היסטורי המיועד לשימור ושומר על הפרדה ברורה בין שתי התקופות.' },
        { q: 'האם אתם מכינים תוכניות עירוניות ותוכניות אב?', a: 'כן. לצד תכנון בניינים, המשרד מכין תוכניות סטטוטוריות ותוכניות אב, בהובלת מתכננת הערים ג׳נין בליש.' },
        { q: 'באילו אזורים אתם עובדים?', a: 'בכל הארץ, מהמשרדים שלנו בצפון (טבריה) ובמרכז (בגבול תל אביב).' },
      ],
    },
  },

  // ───────────────────────────────────────────── Hospitality
  {
    slug: 'hospitality',
    updated: '2026-12-05',
    en: {
      title: 'Hotel & Hospitality Architects | Bellish Architects',
      description: 'Bellish Architects designs hotels and hospitality projects in Israel, from boutique hotels in historic buildings to new hospitality buildings.',
      eyebrow: 'Expertise — Hospitality',
      h1: 'hospitality',
      name: 'Hospitality',
      summary: 'Hotels, including hotels in historic buildings.',
      intro: 'We design hotels and hospitality projects — from boutique hotels inside historic buildings to new buildings made for guests.',
      sections: [
        {
          label: 'A sense of place',
          paras: [
            'A good hotel lets its guests feel where they are. We design hospitality projects that start from what a site already has — an old building, a view, local materials — and add contemporary rooms, public spaces and services around it.',
            'A hotel is also a business plan. The number of rooms, the mix of room types, the back-of-house and the guest’s path through the building all have to work before the interiors are designed; we resolve them together with the architecture, from the first feasibility study.',
          ],
        },
        {
          label: 'Heritage and hospitality',
          paras: [
            'Historic buildings make memorable hotels, but they come with rules: preservation requirements, an existing structure and limits on what can change. ' + STUDIO_EN + ' The studio works through the planning side of these projects as well as the design.',
          ],
        },
      ],
      stagesLabel: 'What we do at each stage',
      stages: [
        { name: 'Feasibility and room programme', text: 'How many rooms a building or site can hold, in which sizes and layouts, and what else the hotel needs.' },
        { name: 'Planning and permits', text: 'Zoning, building permits, and preservation requirements where a building is listed.' },
        { name: 'Design', text: 'The building, public spaces and room types, with materials and custom details.' },
        STAGES_EN.supervision,
      ],
      projectsLabel: 'Selected projects',
      projects: [
        { slug: 'g-hotel', text: 'A 40-room boutique hotel inside a historic building.' },
      ],
      faqLabel: 'Questions',
      faq: [
        { q: 'Do you design hotels?', a: 'Yes — boutique hotels and hospitality projects, including hotels inside historic buildings such as G Hotel, with 40 rooms.' },
        { q: 'When should an architect join a hotel project?', a: 'As early as possible. The number and mix of rooms, the back-of-house and the planning constraints decide whether a hotel works, and they are easiest to change at the feasibility stage.' },
        { q: 'Where do you work?', a: 'Across Israel, from our offices in the north (Tiberias) and in the centre (on the Tel Aviv border).' },
      ],
    },
    he: {
      title: 'אדריכלים למלונות ואירוח | בליש אדריכלים',
      description: 'בליש אדריכלים מתכננים מלונות ופרויקטים של אירוח בישראל, ממלונות בוטיק במבנים היסטוריים ועד בנייני מלונאות חדשים.',
      eyebrow: 'תחומים — מלונאות',
      h1: 'מלונאות ואירוח',
      name: 'מלונאות',
      summary: 'מלונות, כולל מלונות במבנים היסטוריים.',
      intro: 'אנחנו מתכננים מלונות ופרויקטים של אירוח — ממלונות בוטיק בתוך מבנים היסטוריים ועד בניינים חדשים שנבנו בשביל האורחים.',
      sections: [
        {
          label: 'תחושת מקום',
          paras: [
            'מלון טוב נותן לאורחים להרגיש איפה הם נמצאים. אנחנו מתכננים פרויקטים של אירוח שמתחילים ממה שכבר יש באתר — מבנה ישן, נוף, חומרים מקומיים — ומוסיפים סביבו חדרים, מרחבים ציבוריים ושירותים עכשוויים.',
            'מלון הוא גם תוכנית עסקית. מספר החדרים, תמהיל סוגי החדרים, אזורי השירות ומסלול האורח בבניין צריכים לעבוד לפני שמתכננים את הפנים; אנחנו פותרים אותם יחד עם האדריכלות, כבר מבדיקת ההיתכנות הראשונה.',
          ],
        },
        {
          label: 'מורשת ואירוח',
          paras: [
            'מבנים היסטוריים הופכים למלונות בלתי נשכחים, אבל הם מגיעים עם כללים: דרישות שימור, מבנה קיים ומגבלות על מה שאפשר לשנות. ' + STUDIO_HE + ' המשרד מטפל גם בצד התכנוני של פרויקטים כאלה, ולא רק בעיצוב.',
          ],
        },
      ],
      stagesLabel: 'מה אנחנו עושים בכל שלב',
      stages: [
        { name: 'היתכנות ופרוגרמת חדרים', text: 'כמה חדרים מבנה או מגרש יכולים להכיל, באילו גדלים ותצורות, ומה עוד המלון צריך.' },
        { name: 'תכנון והיתרים', text: 'תב״ע, היתרי בנייה, ודרישות שימור כשהמבנה מיועד לשימור.' },
        { name: 'תכנון', text: 'הבניין, המרחבים הציבוריים וסוגי החדרים, כולל חומרים ופרטים בהתאמה.' },
        STAGES_HE.supervision,
      ],
      projectsLabel: 'פרויקטים נבחרים',
      projects: [
        { slug: 'g-hotel', text: 'מלון בוטיק של 40 חדרים בתוך מבנה היסטורי.' },
      ],
      faqLabel: 'שאלות',
      faq: [
        { q: 'האם אתם מתכננים מלונות?', a: 'כן — מלונות בוטיק ופרויקטים של אירוח, כולל מלונות בתוך מבנים היסטוריים, כמו G Hotel עם 40 חדרים.' },
        { q: 'מתי כדאי לצרף אדריכל לפרויקט מלונאות?', a: 'כמה שיותר מוקדם. מספר החדרים והתמהיל שלהם, אזורי השירות והמגבלות התכנוניות קובעים אם המלון עובד, והכי קל לשנות אותם בשלב ההיתכנות.' },
        { q: 'באילו אזורים אתם עובדים?', a: 'בכל הארץ, מהמשרדים שלנו בצפון (טבריה) ובמרכז (בגבול תל אביב).' },
      ],
    },
  },
];

/** The /services/ index page ("expertise" / "תחומים"). */
export const servicesIndex = {
  en: {
    title: 'Expertise — Residential, Mixed-Use, Offices & Urban Renewal | Bellish Architects',
    description: 'What Bellish Architects designs: multi-storey residential buildings, mixed-use and commercial, offices, urban renewal and hospitality, across Israel.',
    eyebrow: 'Expertise',
    h1: 'what we design',
    intro: 'An architecture and urban-planning studio for dense, multi-storey building: housing, mixed-use, offices, urban renewal and hospitality.',
  },
  he: {
    title: 'תחומים — מגורים, עירוב שימושים, משרדים והתחדשות עירונית | בליש אדריכלים',
    description: 'מה בליש אדריכלים מתכננים: בנייה רוויה ובנייני מגורים, עירוב שימושים ומסחר, משרדים, התחדשות עירונית ומלונאות, בכל הארץ.',
    eyebrow: 'תחומים',
    h1: 'מה אנחנו מתכננים',
    intro: 'משרד אדריכלות ותכנון ערים לבנייה רוויה ורב-קומתית: מגורים, עירוב שימושים, משרדים, התחדשות עירונית ומלונאות.',
  },
};
