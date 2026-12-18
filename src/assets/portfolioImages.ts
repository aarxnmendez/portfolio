import type { ImageMetadata } from 'astro';
import type { Lang } from '../data/portfolioData';
import profilePhoto from './images/aaron-mendez.png';
import dsavisionCover from './images/dsavision-cover.png';
import dsavisionCoverEs from './images/dsavision-cover-es.png';
import ecocompaneirosCover from './images/ecocompaneiros-cover.png';

/** Hero portrait (LCP). */
export const heroProfileImage: ImageMetadata = profilePhoto;

const projectImages: Record<string, ImageMetadata> = {
  ecocompaneiros: ecocompaneirosCover,
  dsavision: dsavisionCover,
};

/** Covers with text on them, in the page's language when it differs. */
const localizedProjectImages: Partial<Record<Lang, Record<string, ImageMetadata>>> = {
  es: { dsavision: dsavisionCoverEs },
};

export function getProjectImage(projectId: string, lang: Lang): ImageMetadata | undefined {
  return localizedProjectImages[lang]?.[projectId] ?? projectImages[projectId];
}
