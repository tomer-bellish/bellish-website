// Service pages, in English (/services/<slug>/) and Hebrew (/he/services/<slug>/). Each language version links the
// other with hreflang. Facts come from projects.ts, the Studio page and site.ts only.
// DRAFT 2026-12-05 (branch seo-draft-2026-w49): everything marked TODO(owner) needs Tomer's confirmation before going live.

export type Lang = 'en' | 'he';

export interface ServiceText {
  /** <title> */
  title: string;
  /** Meta description, 50–170 characters. */
  description: string;
  /** Small line above the heading. */
  eyebrow: string;
  /** Lowercase heading (English) / heading (Hebrew). */
  h1: string;
  /** Short name used in links between service pages. */
  name: string;
  intro: string;
  /** Numbered text sections. */
  sections: { label: string; paras: string[] }[];
  /** "What we do at each stage". */
  stagesLabel: string;
  stages: { name: string; text: string }[];
  projectsLabel: string;
  /** Project slug → one or two sentences about it, written for this service. */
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

// TODO(owner): confirm the stage list matches what the studio actually offers (feasibility, zoning / תב"ע,
// permits, detailed design, site supervision) — it is written from the recommendations, not from a price list.

export const services: Service[] = [
  // ───────────────────────────────────────────── Residential buildings
  {
    slug: 'residential-buildings',
    updated: '2026-12-05',
    en: {
      title: 'Residential Building Architects in Tiberias | Bellish Architects',
      description: 'Bellish Architects designs apartment buildings for developers in Tiberias and the Galilee, from feasibility and zoning to permits and site supervision.',
      eyebrow: 'Services — Residential buildings',
      h1: 'residential buildings',
      name: 'Residential buildings',
      intro: 'We design apartment buildings for developers and landowners in Tiberias, the Galilee and northern Israel — from the first massing study on a plot to the last site visit before residents move in.',
      sections: [
        {
          label: 'For developers',
          paras: [
            'Bellish Architects was founded in 2020 by architect Tomer Bellish and urban planner Jenine Bellish. The studio works from two offices, in Tiberias (Kidmat HaGalil) and on the Tel Aviv border, with a team of ten. Residential buildings are the core of our practice: multi-family buildings on urban plots, where the number of units, the building envelope the plan allows and the quality of every single apartment all have to work together.',
            'Having an architect and an urban planner in the same studio means the statutory side of a project — what the plan allows today, and what it could allow — is part of the design conversation from the first day, not a separate report that arrives later.',
          ],
        },
        {
          label: 'Where we work',
          paras: [
            'Most of our residential work is in Tiberias and in the towns and communities around the Sea of Galilee, the Lower Galilee and the Jordan Valley. Being based in the region, we design for its conditions: the heat, the slopes, and the views toward the lake that every apartment wants a share of. Our second office, on the Tel Aviv border, works with clients in the centre of the country.',
          ],
        },
      ],
      stagesLabel: 'What we do at each stage',
      stages: [
        { name: 'Feasibility', text: 'Massing studies and unit counts for a plot, so a developer knows what can be built before buying or committing.' },
        { name: 'Zoning and statutory planning', text: 'Reading the existing plan (תב״ע), and preparing changes or new plans where a project needs more than the plan allows.' },
        { name: 'Building permit', text: 'Permit drawings, and coordination with the local planning committee and the project consultants.' },
        { name: 'Detailed design', text: 'Apartment layouts, facades, materials, lobbies, parking and the ground floor, developed with models and drawings.' },
        { name: 'Site supervision', text: 'Architectural supervision during construction, so the finished building is true to the drawings.' },
      ],
      projectsLabel: 'Selected residential projects',
      projects: [
        { slug: 'wingate-10', text: 'Two residential buildings with 53 apartments in central Tiberias: 8,500 m² on a 2,000 m² plot that was long the family home of the developer’s parents. The studio developed two design alternatives for the site.' },
        { slug: 'tel-hai-3', text: 'An 18-apartment building of 2,400 m² on Tel Hai Street, Tiberias, beside a historic house designated for preservation. The new volume rises above the old house and leans gently over it, with deep planted balconies facing the city and the Sea of Galilee.' },
      ],
      faqLabel: 'Questions developers ask',
      faq: [
        { q: 'Do you design residential buildings for developers?', a: 'Yes. Apartment buildings for developers and landowners are the core of our work, from feasibility and zoning through the building permit, detailed design and site supervision. Current projects include Wingate 10 (53 apartments) and Tel Hai 3 (18 apartments), both in Tiberias.' },
        { q: 'Which areas do you work in?', a: 'Mainly Tiberias, the Galilee, the Sea of Galilee and the Jordan Valley, from our office in Kidmat HaGalil, Tiberias. We also work in central Israel from our second office on the Tel Aviv border.' },
        { q: 'Can you help before the land is bought?', a: 'Yes. A feasibility study — what the plan allows, how many units fit, and how the building could sit on the plot — is often the first thing we prepare for a developer.' },
        { q: 'Do you handle zoning changes (תב״ע)?', a: 'The studio was founded by an architect and an urban planner, so statutory planning is done in-house, side by side with the architectural design.' },
      ],
    },
    he: {
      title: 'אדריכלים לבנייני מגורים בטבריה ובגליל | בליש אדריכלים',
      description: 'בליש אדריכלים מתכננים בנייני מגורים ליזמים בטבריה ובגליל: מבדיקת היתכנות ותב״ע, דרך היתר בנייה ותכנון מפורט ועד פיקוח עליון.',
      eyebrow: 'שירותים — בנייני מגורים',
      h1: 'בנייני מגורים',
      name: 'בנייני מגורים',
      intro: 'אנחנו מתכננים בנייני מגורים ליזמים ולבעלי קרקע בטבריה, בגליל ובצפון — מבדיקת הנפחים הראשונה על המגרש ועד ביקור האתר האחרון לפני שהדיירים נכנסים.',
      sections: [
        {
          label: 'ליזמים',
          paras: [
            'בליש אדריכלים נוסד ב-2020 על ידי האדריכל תומר בליש ומתכננת הערים ג׳נין בליש. המשרד פועל משני סניפים, בטבריה (קדמת הגליל) ובגבול תל אביב, עם צוות של עשרה אנשים. בנייני מגורים הם לב העבודה שלנו: בניינים רב-משפחתיים על מגרשים עירוניים, שבהם מספר יחידות הדיור, מעטפת הבנייה שהתוכנית מתירה ואיכות כל דירה ודירה צריכים לעבוד יחד.',
            'אדריכל ומתכננת ערים באותו משרד פירושם שהצד הסטטוטורי של הפרויקט — מה התוכנית מתירה היום, ומה היא יכולה להתיר — הוא חלק משיחת התכנון כבר מהיום הראשון, ולא דוח נפרד שמגיע בהמשך.',
          ],
        },
        {
          label: 'איפה אנחנו עובדים',
          paras: [
            'רוב עבודת המגורים שלנו היא בטבריה וביישובים סביב הכנרת, בגליל התחתון ובעמק הירדן. כמשרד שיושב באזור, אנחנו מתכננים לתנאים שלו: החום, הטופוגרפיה, והמבטים לכנרת שכל דירה רוצה ליהנות מהם. הסניף השני שלנו, בגבול תל אביב, עובד עם לקוחות במרכז הארץ.',
          ],
        },
      ],
      stagesLabel: 'מה אנחנו עושים בכל שלב',
      stages: [
        { name: 'בדיקת היתכנות', text: 'בדיקות נפחים ומספר יחידות דיור למגרש, כדי שהיזם יידע מה אפשר לבנות לפני רכישה או התחייבות.' },
        { name: 'תכנון סטטוטורי ותב״ע', text: 'ניתוח התוכנית הקיימת, והכנת שינויים או תוכניות חדשות כשהפרויקט צריך יותר ממה שהתוכנית מתירה.' },
        { name: 'היתר בנייה', text: 'תוכניות להיתר, ותיאום מול הוועדה המקומית לתכנון ולבנייה ויועצי הפרויקט.' },
        { name: 'תכנון מפורט', text: 'תכנון הדירות, החזיתות, החומרים, הלובאים, החניה וקומת הקרקע, בעבודה עם מודלים ושרטוטים.' },
        { name: 'פיקוח עליון', text: 'ליווי אדריכלי בזמן הבנייה, כדי שהבניין הגמור יהיה נאמן לתכנון.' },
      ],
      projectsLabel: 'פרויקטים נבחרים',
      projects: [
        { slug: 'wingate-10', text: 'שני בנייני מגורים עם 53 דירות במרכז טבריה: 8,500 מ״ר על מגרש של 2,000 מ״ר, שבמשך שנים היה בית המשפחה של הורי היזם. המשרד פיתח לאתר שתי חלופות תכנון.' },
        { slug: 'tel-hai-3', text: 'בניין של 18 דירות ו-2,400 מ״ר ברחוב תל חי בטבריה, לצד בית היסטורי המיועד לשימור. הנפח החדש מתרומם מעל הבית הישן ונשען מעליו בעדינות, עם מרפסות עמוקות ומגוננות הפונות אל העיר ואל הכנרת.' },
      ],
      faqLabel: 'שאלות שיזמים שואלים',
      faq: [
        { q: 'האם אתם מתכננים בנייני מגורים ליזמים?', a: 'כן. בנייני מגורים ליזמים ולבעלי קרקע הם לב העבודה שלנו, מבדיקת היתכנות ותב״ע, דרך היתר בנייה ותכנון מפורט ועד פיקוח עליון. בין הפרויקטים הנוכחיים: Wingate 10 (53 דירות) ו-Tel Hai 3 (18 דירות), שניהם בטבריה.' },
        { q: 'באילו אזורים אתם עובדים?', a: 'בעיקר בטבריה, בגליל, סביב הכנרת ובעמק הירדן, מהמשרד שלנו בקדמת הגליל. אנחנו עובדים גם במרכז הארץ מהסניף השני, בגבול תל אביב.' },
        { q: 'אפשר להיעזר בכם לפני רכישת הקרקע?', a: 'כן. בדיקת היתכנות — מה התוכנית מתירה, כמה יחידות דיור נכנסות, ואיך הבניין יכול לשבת על המגרש — היא לעיתים קרובות הדבר הראשון שאנחנו מכינים ליזם.' },
        { q: 'האם אתם מטפלים בשינויי תב״ע?', a: 'המשרד נוסד על ידי אדריכל ומתכננת ערים, ולכן התכנון הסטטוטורי נעשה בתוך המשרד, לצד התכנון האדריכלי.' },
      ],
    },
  },

  // ───────────────────────────────────────────── Mixed-use & offices
  {
    slug: 'mixed-use-offices',
    updated: '2026-12-05',
    en: {
      title: 'Mixed-Use & Office Building Architects, Tiberias | Bellish Architects',
      description: 'Bellish Architects designs mixed-use and office buildings in Tiberias and the Galilee: active retail ground floors, flexible offices, city-centre sites.',
      eyebrow: 'Services — Mixed-use & offices',
      h1: 'mixed-use & offices',
      name: 'Mixed-use & offices',
      intro: 'We design office and mixed-use buildings for developers and property owners: shops at street level and flexible, well-lit workspace above, on city-centre plots in Tiberias and the Galilee.',
      sections: [
        {
          label: 'Buildings that work at street level',
          paras: [
            'A mixed-use building has two audiences: the people who work upstairs, and everyone who walks past. We design the ground floor as part of the street — open, inviting retail frontage that encourages pedestrian movement — and the upper floors as flexible floor plates that tenants can divide and change over time.',
            'In a city like Tiberias, where the historic centre is being renewed, a well-designed commercial building does more than add floor area. It brings people and activity back to the street, and sets a standard for the buildings that follow it.',
          ],
        },
        {
          label: 'Who we work with',
          paras: [
            'Developers, property owners and businesses building their own premises. Founded in 2020 by architect Tomer Bellish and urban planner Jenine Bellish, the studio combines architecture and urban planning — which matters on mixed-use sites, where the land uses a plan allows decide what can go where, and in what proportion. We work from Tiberias (Kidmat HaGalil) and from a second office on the Tel Aviv border.',
          ],
        },
      ],
      stagesLabel: 'What we do at each stage',
      stages: [
        { name: 'Feasibility and mix', text: 'Testing which uses a plot and its plan allow — retail, offices, housing — how much of each, and how they stack.' },
        { name: 'Zoning and statutory planning', text: 'Reading the existing plan, and preparing changes to land uses or building rights where the project needs them.' },
        { name: 'Building permit', text: 'Permit drawings, and coordination with the local planning committee and the consultants.' },
        { name: 'Detailed design', text: 'Cores and circulation, separate entrances for each use, servicing, parking, facades and materials.' },
        { name: 'Site supervision', text: 'Architectural supervision during construction.' },
      ],
      projectsLabel: 'Selected projects',
      projects: [
        { slug: 'p-office', text: 'A new commercial and office building of 1,100 m² on a 900 m² plot on Alhadif Street, along the main urban axis of Tiberias. An open retail ground floor strengthens the link between the street and the building; the upper levels hold flexible, well-lit offices, in clean modern lines with locally inspired materials.' },
        { slug: 'g-hotel', text: 'A 40-room boutique hotel inside one of Tiberias’ most historic buildings — another city-centre project where a new use brings activity back to the street.' },
      ],
      faqLabel: 'Questions developers ask',
      faq: [
        { q: 'Do you design mixed-use buildings with retail and offices?', a: 'Yes. P Office on Alhadif Street in Tiberias combines an open retail ground floor with flexible offices on the upper levels. We design the full building, from feasibility and permits to detailed design.' },
        { q: 'Can you check what a plot allows before design starts?', a: 'Yes. With an urban planner in the studio, we can read the plan for a site and show which mix of uses and how much floor area it supports, before any design work begins.' },
        { q: 'Where are you based?', a: 'Our main office is in Kidmat HaGalil, Tiberias, and our second office is on the Tel Aviv border (Big Fashion Tower, Ramat HaSharon). Most of our commercial work is in Tiberias and the Galilee.' },
        { q: 'Do you also design residential and hospitality buildings?', a: 'Yes. Residential buildings for developers are the core of our work, and we design boutique hotels as well — see our residential buildings and hospitality pages.' },
      ],
    },
    he: {
      title: 'אדריכלים לבנייני משרדים ועירוב שימושים בטבריה | בליש אדריכלים',
      description: 'בליש אדריכלים מתכננים בנייני משרדים ועירוב שימושים בטבריה ובגליל: מסחר פעיל בקומת הקרקע, משרדים גמישים ומגרשים במרכז העיר.',
      eyebrow: 'שירותים — עירוב שימושים ומשרדים',
      h1: 'עירוב שימושים ומשרדים',
      name: 'עירוב שימושים ומשרדים',
      intro: 'אנחנו מתכננים בנייני משרדים ובניינים בעירוב שימושים ליזמים ולבעלי נכסים: מסחר בגובה הרחוב ומשרדים גמישים ומוארים מעליו, על מגרשים במרכז העיר בטבריה ובגליל.',
      sections: [
        {
          label: 'בניינים שעובדים בגובה הרחוב',
          paras: [
            'לבניין בעירוב שימושים יש שני קהלים: מי שעובד בקומות העליונות, וכל מי שעובר ברחוב. אנחנו מתכננים את קומת הקרקע כחלק מהרחוב — חזית מסחרית פתוחה ומזמינה שמעודדת תנועת הולכי רגל — ואת הקומות העליונות כקומות גמישות שהשוכרים יכולים לחלק ולשנות לאורך השנים.',
            'בעיר כמו טבריה, שבה המרכז ההיסטורי עובר התחדשות, בניין מסחרי מתוכנן היטב עושה יותר מלהוסיף שטח. הוא מחזיר אנשים ופעילות לרחוב, וקובע רף לבניינים שיבואו אחריו.',
          ],
        },
        {
          label: 'עם מי אנחנו עובדים',
          paras: [
            'יזמים, בעלי נכסים ועסקים שבונים לעצמם. המשרד נוסד ב-2020 על ידי האדריכל תומר בליש ומתכננת הערים ג׳נין בליש, ומשלב אדריכלות ותכנון ערים — וזה חשוב במגרשים בעירוב שימושים, שבהם השימושים שהתוכנית מתירה קובעים מה ייכנס לאן ובאיזה היקף. אנחנו עובדים מטבריה (קדמת הגליל) ומסניף שני בגבול תל אביב.',
          ],
        },
      ],
      stagesLabel: 'מה אנחנו עושים בכל שלב',
      stages: [
        { name: 'היתכנות ותמהיל', text: 'בדיקה אילו שימושים המגרש והתוכנית מתירים — מסחר, משרדים, מגורים — כמה מכל אחד, ואיך הם נערמים זה על זה.' },
        { name: 'תכנון סטטוטורי ותב״ע', text: 'ניתוח התוכנית הקיימת, והכנת שינויים בייעודי הקרקע או בזכויות הבנייה כשהפרויקט צריך אותם.' },
        { name: 'היתר בנייה', text: 'תוכניות להיתר, ותיאום מול הוועדה המקומית והיועצים.' },
        { name: 'תכנון מפורט', text: 'גרעינים ותנועה, כניסות נפרדות לכל שימוש, שירותים, חניה, חזיתות וחומרים.' },
        { name: 'פיקוח עליון', text: 'ליווי אדריכלי בזמן הבנייה.' },
      ],
      projectsLabel: 'פרויקטים נבחרים',
      projects: [
        { slug: 'p-office', text: 'בניין מסחר ומשרדים חדש של 1,100 מ״ר על מגרש של 900 מ״ר ברחוב אלחדיף, לאורך הציר העירוני המרכזי של טבריה. קומת קרקע מסחרית ופתוחה מחזקת את הקשר בין הרחוב לבניין, ובקומות העליונות משרדים גמישים ומוארים, בקווים נקיים ובחומרים בהשראה מקומית.' },
        { slug: 'g-hotel', text: 'מלון בוטיק של 40 חדרים באחד הבניינים ההיסטוריים של טבריה — עוד פרויקט במרכז העיר שבו שימוש חדש מחזיר פעילות לרחוב.' },
      ],
      faqLabel: 'שאלות שיזמים שואלים',
      faq: [
        { q: 'האם אתם מתכננים בניינים בעירוב שימושים, עם מסחר ומשרדים?', a: 'כן. P Office ברחוב אלחדיף בטבריה משלב קומת קרקע מסחרית פתוחה עם משרדים גמישים בקומות העליונות. אנחנו מתכננים את הבניין כולו, מבדיקת היתכנות והיתרים ועד תכנון מפורט.' },
        { q: 'אפשר לבדוק מה המגרש מתיר לפני שמתחילים לתכנן?', a: 'כן. עם מתכננת ערים במשרד, אנחנו יכולים לקרוא את התוכנית החלה על המגרש ולהראות איזה תמהיל שימושים וכמה שטח היא מאפשרת, עוד לפני שמתחילים בתכנון.' },
        { q: 'איפה המשרד?', a: 'המשרד הראשי בקדמת הגליל, טבריה, והסניף השני בגבול תל אביב (מגדל ביג פאשן, רמת השרון). רוב העבודה המסחרית שלנו בטבריה ובגליל.' },
        { q: 'אתם מתכננים גם בנייני מגורים ומלונות?', a: 'כן. בנייני מגורים ליזמים הם לב העבודה שלנו, ואנחנו מתכננים גם מלונות בוטיק — ראו את עמודי בנייני המגורים והמלונאות.' },
      ],
    },
  },

  // ───────────────────────────────────────────── Urban renewal
  // TODO(owner): does the studio have a TAMA 38 or pinui binui project (current or past) that can be named here?
  // Until then the page offers the service and shows Wingate 10 / Tel Hai 3 as infill and heritage examples.
  // TODO(owner): check the wording on TAMA 38 and the tracks replacing it is current for Tiberias.
  {
    slug: 'urban-renewal',
    updated: '2026-12-05',
    en: {
      title: 'Urban Renewal Architects — TAMA 38 & Pinui Binui | Bellish Architects',
      description: 'Urban renewal architecture and planning in Tiberias and the Galilee: TAMA 38, pinui binui, city-centre infill and new buildings beside preserved ones.',
      eyebrow: 'Services — Urban renewal',
      h1: 'urban renewal',
      name: 'Urban renewal',
      intro: 'We design new buildings inside the existing city: replacing older low-rise buildings with residential schemes, adding to and rebuilding existing buildings, and building next to structures designated for preservation.',
      sections: [
        {
          label: 'Architecture and planning under one roof',
          paras: [
            'Urban renewal projects are decided as much by planning as by design. The number of units, the rights a plan grants and the process with residents and the local committee shape the building long before a facade is drawn. Bellish Architects was founded by an architect, Tomer Bellish, and an urban planner, Jenine Bellish; on renewal projects both disciplines work at the same table, for developers and for municipalities.',
          ],
        },
        {
          label: 'Tiberias and the north',
          paras: [
            'Tiberias has an old centre, a long history and a large stock of older buildings — and a growing need for new housing close to the lake and to the city’s services. Our main office is in Kidmat HaGalil, Tiberias. Our projects in the city include a 53-apartment scheme on a plot that was a single family home, a residential building beside a listed historic house, and a commercial building meant to help revitalise the historic centre.',
          ],
        },
      ],
      stagesLabel: 'What we do',
      stages: [
        { name: 'Strengthening and addition (TAMA 38)', text: 'Adding floors and apartments to existing buildings, and the demolition-and-rebuild track, under the national and municipal plans that apply.' },
        { name: 'Pinui binui', text: 'Replacing older buildings, or groups of buildings, with new residential schemes — including the statutory planning these projects need.' },
        { name: 'Infill and densification', text: 'New residential buildings on central plots that were once occupied by single houses.' },
        { name: 'Building beside heritage', text: 'New buildings next to, or above, structures designated for preservation, keeping old and new distinct.' },
        { name: 'Urban planning and master plans', text: 'Statutory plans and master plans for sites and neighbourhoods.' },
      ],
      projectsLabel: 'Related projects',
      projects: [
        { slug: 'wingate-10', text: 'Two buildings with 53 apartments on a 2,000 m² plot in central Tiberias that was long a single family home — city-centre densification, on a site rich with memory.' },
        { slug: 'tel-hai-3', text: 'An 18-apartment building beside a historic house designated for preservation. The conserved house keeps its character; the new volume rises above it and leans gently over it, so each period stays legible.' },
        { slug: 'p-office', text: 'A retail and office building on Alhadif Street, designed to help revitalise the historic centre of Tiberias.' },
      ],
      faqLabel: 'Questions about urban renewal',
      faq: [
        { q: 'Do you design TAMA 38 and pinui binui projects?', a: 'Yes. We offer architecture and statutory planning for strengthening-and-addition, demolition-and-rebuild and pinui binui projects, for developers and municipalities, mainly in Tiberias and the Galilee.' },
        { q: 'Can you design a new building next to a preserved one?', a: 'Yes. In Tel Hai 3, Tiberias, an 18-apartment building rises beside a historic house designated for preservation, keeping the old house intact and the two periods clearly distinct.' },
        { q: 'Do you work with municipalities?', a: 'Yes. Alongside buildings, the studio prepares urban plans and master plans, led by urban planner Jenine Bellish.' },
        { q: 'Where do you work?', a: 'Mainly in Tiberias, the Galilee and northern Israel, from our office in Kidmat HaGalil, and in central Israel from our second office on the Tel Aviv border.' },
      ],
    },
    he: {
      title: 'אדריכלים להתחדשות עירונית — תמ״א 38 ופינוי בינוי | בליש אדריכלים',
      description: 'אדריכלות ותכנון להתחדשות עירונית בטבריה ובגליל: תמ״א 38, פינוי בינוי, ציפוף במרכז העיר ובנייה חדשה לצד מבנים לשימור.',
      eyebrow: 'שירותים — התחדשות עירונית',
      h1: 'התחדשות עירונית',
      name: 'התחדשות עירונית',
      intro: 'אנחנו מתכננים בניינים חדשים בתוך העיר הקיימת: החלפת בניינים ישנים ונמוכים בפרויקטים של מגורים, תוספות ובנייה מחדש של בניינים קיימים, ובנייה לצד מבנים המיועדים לשימור.',
      sections: [
        {
          label: 'אדריכלות ותכנון תחת קורת גג אחת',
          paras: [
            'פרויקטים של התחדשות עירונית מוכרעים בתכנון לא פחות מאשר בעיצוב. מספר יחידות הדיור, הזכויות שהתוכנית מעניקה והתהליך מול הדיירים והוועדה המקומית מעצבים את הבניין הרבה לפני ששרטטו חזית. בליש אדריכלים נוסד על ידי אדריכל, תומר בליש, ומתכננת ערים, ג׳נין בליש; בפרויקטים של התחדשות שני התחומים עובדים סביב אותו שולחן, עבור יזמים ועבור רשויות.',
          ],
        },
        {
          label: 'טבריה והצפון',
          paras: [
            'לטבריה מרכז עתיק, היסטוריה ארוכה ומלאי גדול של בניינים ישנים — וצורך גובר בדיור חדש קרוב לכנרת ולשירותי העיר. המשרד הראשי שלנו בקדמת הגליל, טבריה. בין הפרויקטים שלנו בעיר: 53 דירות על מגרש שהיה בית משפחה אחד, בניין מגורים לצד בית היסטורי לשימור, ובניין מסחרי שנועד לסייע בהחייאת המרכז ההיסטורי.',
          ],
        },
      ],
      stagesLabel: 'מה אנחנו עושים',
      stages: [
        { name: 'חיזוק ותוספת (תמ״א 38)', text: 'תוספת קומות ודירות לבניינים קיימים, ומסלול הריסה ובנייה מחדש, במסגרת התוכניות הארציות והעירוניות החלות.' },
        { name: 'פינוי בינוי', text: 'החלפת בניינים ישנים, או מתחמים, בפרויקטים חדשים של מגורים — כולל התכנון הסטטוטורי שהפרויקטים האלה דורשים.' },
        { name: 'ציפוף ובנייה במרקם', text: 'בנייני מגורים חדשים על מגרשים מרכזיים שבעבר עמדו עליהם בתים צמודי קרקע.' },
        { name: 'בנייה לצד מורשת', text: 'בניינים חדשים ליד מבנים לשימור או מעליהם, תוך הפרדה ברורה בין הישן לחדש.' },
        { name: 'תכנון עירוני ותוכניות אב', text: 'תוכניות סטטוטוריות ותוכניות אב למגרשים ולשכונות.' },
      ],
      projectsLabel: 'פרויקטים קשורים',
      projects: [
        { slug: 'wingate-10', text: 'שני בניינים עם 53 דירות על מגרש של 2,000 מ״ר במרכז טבריה, שבמשך שנים היה בית משפחה אחד — ציפוף במרכז העיר, על מגרש עמוס זיכרונות.' },
        { slug: 'tel-hai-3', text: 'בניין של 18 דירות לצד בית היסטורי המיועד לשימור. הבית המשומר שומר על אופיו, והנפח החדש מתרומם מעליו ונשען עליו בעדינות, כך ששתי התקופות נשארות קריאות.' },
        { slug: 'p-office', text: 'בניין מסחר ומשרדים ברחוב אלחדיף, שתוכנן כדי לסייע בהחייאת המרכז ההיסטורי של טבריה.' },
      ],
      faqLabel: 'שאלות על התחדשות עירונית',
      faq: [
        { q: 'האם אתם מתכננים פרויקטים של תמ״א 38 ופינוי בינוי?', a: 'כן. אנחנו מציעים אדריכלות ותכנון סטטוטורי לפרויקטים של חיזוק ותוספת, הריסה ובנייה מחדש ופינוי בינוי, עבור יזמים ורשויות, בעיקר בטבריה ובגליל.' },
        { q: 'אפשר לתכנן בניין חדש ליד מבנה לשימור?', a: 'כן. ב-Tel Hai 3 בטבריה, בניין של 18 דירות מתרומם לצד בית היסטורי המיועד לשימור, תוך שמירה על הבית הישן והפרדה ברורה בין שתי התקופות.' },
        { q: 'האם אתם עובדים עם רשויות מקומיות?', a: 'כן. לצד תכנון בניינים, המשרד מכין תוכניות עירוניות ותוכניות אב, בהובלת מתכננת הערים ג׳נין בליש.' },
        { q: 'באילו אזורים אתם עובדים?', a: 'בעיקר בטבריה, בגליל ובצפון, מהמשרד שלנו בקדמת הגליל, ובמרכז הארץ מהסניף השני בגבול תל אביב.' },
      ],
    },
  },

  // ───────────────────────────────────────────── Hospitality
  {
    slug: 'hospitality',
    updated: '2026-12-05',
    en: {
      title: 'Boutique Hotel & Hospitality Architects, Tiberias | Bellish Architects',
      description: 'Bellish Architects designs boutique hotels and hospitality projects in Tiberias and the Galilee, including hotels inside historic, preserved buildings.',
      eyebrow: 'Services — Hospitality',
      h1: 'hospitality',
      name: 'Hospitality',
      intro: 'We design boutique hotels and hospitality projects in Tiberias, around the Sea of Galilee and across the Galilee — including hotels inside historic buildings.',
      sections: [
        {
          label: 'Hotels with a sense of place',
          paras: [
            'Tiberias and the Sea of Galilee draw visitors for their history and their landscape, and a hotel here should let guests feel both. We design hospitality projects that start from what a site already has — an old building, a view, local stone — and add contemporary rooms, public spaces and services around it.',
            'For developers and hotel operators, a hotel is also a business plan. The number of rooms, the mix of room types, the back-of-house and the guest’s path through the building all have to work before the interiors are designed; we resolve them together with the architecture, from the first feasibility study.',
          ],
        },
        {
          label: 'Heritage and hospitality',
          paras: [
            'Historic buildings make memorable hotels, but they come with rules: preservation requirements, existing structure, and limits on what can change. Founded by an architect and an urban planner, the studio works through the planning side of these projects as well as the design — the same approach we take on new residential buildings beside preserved houses in Tiberias.',
          ],
        },
      ],
      stagesLabel: 'What we do at each stage',
      stages: [
        { name: 'Feasibility and room programme', text: 'How many rooms a building or plot can hold, in which sizes and layouts, and what else the hotel needs.' },
        { name: 'Planning and permits', text: 'Zoning, building permits, and preservation requirements where the building is listed.' },
        { name: 'Design', text: 'The building, public spaces and room types, with materials and custom details.' },
        { name: 'Site supervision', text: 'Architectural supervision during construction.' },
      ],
      projectsLabel: 'Selected projects',
      projects: [
        { slug: 'g-hotel', text: 'A 40-room boutique hotel of 2,700 m² inside one of Tiberias’ most historic buildings, on an 800 m² plot in a prime urban setting. Rooms range from compact urban rooms to large suites that reflect the original structure; new interventions use local stone, natural textures and custom detailing. The project is at the concept stage.' },
        { slug: 'tel-hai-3', text: 'An 18-apartment building beside a listed historic house in Tiberias: the same care for old and new, applied to housing.' },
      ],
      faqLabel: 'Questions about hotel projects',
      faq: [
        { q: 'Do you design boutique hotels?', a: 'Yes. G Hotel is a 40-room boutique hotel inside a historic building in Tiberias, with room types from compact rooms to large suites.' },
        { q: 'Can a historic building become a hotel?', a: 'Often, yes — it depends on the building, its preservation status and the plan that applies. In G Hotel, the design keeps the spirit of the original building and adds contemporary interventions in local stone and natural materials.' },
        { q: 'When should an architect join a hotel project?', a: 'As early as possible. The number and mix of rooms, the back-of-house and the planning constraints decide whether a hotel works, and they are cheapest to change at the feasibility stage.' },
        { q: 'Which areas do you work in?', a: 'Tiberias, the Sea of Galilee and the Galilee from our office in Kidmat HaGalil, and central Israel from our office on the Tel Aviv border.' },
      ],
    },
    he: {
      title: 'אדריכלים למלונות בוטיק ואירוח בטבריה | בליש אדריכלים',
      description: 'בליש אדריכלים מתכננים מלונות בוטיק ופרויקטים של אירוח בטבריה ובגליל, כולל מלונות בתוך מבנים היסטוריים לשימור.',
      eyebrow: 'שירותים — מלונאות ואירוח',
      h1: 'מלונאות ואירוח',
      name: 'מלונאות ואירוח',
      intro: 'אנחנו מתכננים מלונות בוטיק ופרויקטים של אירוח בטבריה, סביב הכנרת וברחבי הגליל — כולל מלונות בתוך מבנים היסטוריים.',
      sections: [
        {
          label: 'מלונות עם תחושת מקום',
          paras: [
            'טבריה והכנרת מושכות מבקרים בזכות ההיסטוריה והנוף שלהן, ומלון כאן צריך לתת לאורחים להרגיש את שניהם. אנחנו מתכננים פרויקטים של אירוח שמתחילים ממה שכבר יש באתר — מבנה ישן, נוף, אבן מקומית — ומוסיפים סביבו חדרים, מרחבים ציבוריים ושירותים עכשוויים.',
            'ליזמים ולמפעילי מלונות, מלון הוא גם תוכנית עסקית. מספר החדרים, תמהיל סוגי החדרים, אזורי השירות ומסלול האורח בבניין צריכים לעבוד לפני שמתכננים את הפנים; אנחנו פותרים אותם יחד עם האדריכלות, כבר מבדיקת ההיתכנות הראשונה.',
          ],
        },
        {
          label: 'מורשת ואירוח',
          paras: [
            'מבנים היסטוריים הופכים למלונות בלתי נשכחים, אבל הם מגיעים עם כללים: דרישות שימור, מבנה קיים, ומגבלות על מה שאפשר לשנות. המשרד, שנוסד על ידי אדריכל ומתכננת ערים, מטפל גם בצד התכנוני של פרויקטים כאלה ולא רק בעיצוב — אותה גישה שאנחנו מיישמים בבנייני מגורים חדשים לצד בתים לשימור בטבריה.',
          ],
        },
      ],
      stagesLabel: 'מה אנחנו עושים בכל שלב',
      stages: [
        { name: 'היתכנות ופרוגרמת חדרים', text: 'כמה חדרים בניין או מגרש יכולים להכיל, באילו גדלים ובאילו תצורות, ומה עוד המלון צריך.' },
        { name: 'תכנון והיתרים', text: 'תב״ע, היתרי בנייה, ודרישות שימור כשהמבנה מיועד לשימור.' },
        { name: 'תכנון', text: 'הבניין, המרחבים הציבוריים וסוגי החדרים, כולל חומרים ופרטים בהתאמה אישית.' },
        { name: 'פיקוח עליון', text: 'ליווי אדריכלי בזמן הבנייה.' },
      ],
      projectsLabel: 'פרויקטים נבחרים',
      projects: [
        { slug: 'g-hotel', text: 'מלון בוטיק של 40 חדרים ו-2,700 מ״ר באחד הבניינים ההיסטוריים של טבריה, על מגרש של 800 מ״ר במיקום עירוני מרכזי. החדרים נעים מחדרים עירוניים קומפקטיים ועד סוויטות גדולות המשקפות את המבנה המקורי; ההתערבויות החדשות עשויות אבן מקומית, טקסטורות טבעיות ופרטים בהתאמה אישית. הפרויקט בשלב הרעיון.' },
        { slug: 'tel-hai-3', text: 'בניין של 18 דירות לצד בית היסטורי לשימור בטבריה: אותה הקפדה על הישן והחדש, הפעם במגורים.' },
      ],
      faqLabel: 'שאלות על פרויקטים של מלונאות',
      faq: [
        { q: 'האם אתם מתכננים מלונות בוטיק?', a: 'כן. G Hotel הוא מלון בוטיק של 40 חדרים בתוך מבנה היסטורי בטבריה, עם סוגי חדרים מחדרים קומפקטיים ועד סוויטות גדולות.' },
        { q: 'אפשר להפוך מבנה היסטורי למלון?', a: 'לעיתים קרובות כן — זה תלוי במבנה, במעמד השימור שלו ובתוכנית החלה עליו. ב-G Hotel התכנון שומר על רוח המבנה המקורי ומוסיף התערבויות עכשוויות באבן מקומית ובחומרים טבעיים.' },
        { q: 'מתי כדאי לצרף אדריכל לפרויקט מלונאות?', a: 'כמה שיותר מוקדם. מספר החדרים והתמהיל שלהם, אזורי השירות והמגבלות התכנוניות קובעים אם המלון עובד, והכי זול לשנות אותם בשלב ההיתכנות.' },
        { q: 'באילו אזורים אתם עובדים?', a: 'בטבריה, סביב הכנרת ובגליל מהמשרד שלנו בקדמת הגליל, ובמרכז הארץ מהסניף שלנו בגבול תל אביב.' },
      ],
    },
  },
];
