// A project's text in a given language: English from projects.ts, Hebrew from projects.he.ts.
import type { Project } from './projects';
import { place } from './projects';
import { projectsHe } from './projects.he';
import type { Lang } from '../i18n';

export function projectText(p: Project, lang: Lang) {
  const he = lang === 'he' ? projectsHe[p.slug] : undefined;
  return {
    eyebrow: he?.eyebrow ?? p.eyebrow,
    location: he?.location ?? p.location,
    place: he?.place ?? place(p),
    client: he?.client ?? p.client,
    description: he?.description ?? p.description,
    para1: he?.para1 ?? p.para1,
    para2: he?.para2 ?? p.para2,
    para3: he?.para3 ?? p.para3,
  };
}
