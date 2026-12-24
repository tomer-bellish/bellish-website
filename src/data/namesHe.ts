// Hebrew spellings for people on Hebrew pages (owner-approved, 24.12.2026).
// Studio team: confirmed for the studio page. Others: from plan-hebrew-site-polish.md, approved the same day.
// Offices keep the name they use themselves (owner's decision), so they are not listed here.

export const NAME_HE: Record<string, string> = {
  'tomer bellish': 'תומר בליש', 'jenine bellish': 'ג׳נין בליש', 'gil amsalem': 'גיל אמסלם',
  'carmit ezra': 'כרמית עזרא', 'adi sabo': 'עדי סבו', 'yarden ben hamo': 'ירדן בן חמו',
  'efrat yakuti': 'אפרת יקותי', 'hadar hatav': 'הדר חטב', 'eitan shalom': 'איתן שלום', 'yaniv frid': 'יניב פריד',
  'mor avitan': 'מור אביטן',
  'yehoshua abo': 'יהושע אבו', 'zohar lanir': 'זהר לניר', 'ruti arany': 'רותי ארני', 'reuven amir': 'ראובן אמיר',
  'eyal yosinger': 'אייל יוסינגר', 'mahmoud mansour': 'מחמוד מנסור', 'inbar shefer atia': 'ענבר שפר עטיה',
  'anat astarlis': 'ענת אסטרליס', 'aya ben ezri': 'איה בן עזרי', 'alon zask': 'אלון זסק',
};

// Professions are written as a field, not "architect" / "אדריכלית", so no gender is guessed.
const ROLE_HE: [RegExp, string][] = [
  [/, Conservation Architect\b/g, ', אדריכלות שימור'],
  [/, Landscape Architect\b/g, ', אדריכלות נוף'],
  [/, Architect\b/g, ', אדריכלות'],
  [/^Photos: courtesy of Shaldag Beach$/, 'צילומים: באדיבות חוף שלדג'],
  [/\bPhotos?: /g, 'צילום: '],
  [/^In-house$/, 'במשרד'],
];

/** A credits line ("Jenine Bellish, Carmit Ezra" / "Yehoshua Abo, Architect · SO Architects") in Hebrew. */
export function creditsHe(line: string): string {
  let s = line;
  for (const [re, he] of ROLE_HE) s = s.replace(re, he);
  for (const [en, he] of Object.entries(NAME_HE)) {
    s = s.replace(new RegExp(`\\b${en.replace(/ /g, '\\s+')}\\b`, 'gi'), he);
  }
  return s;
}
