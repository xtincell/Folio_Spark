import { CASE_STUDIES } from '../components/folio/data/cases';

/** ImageGen presentations on white. Original artwork remains available in each case. */
export const PROJECT_PRESENTATIONS: Record<string, string> = Object.fromEntries(
  CASE_STUDIES.filter((project) => !project.hidden && project.slug !== 'faire-part')
    .map(({ slug }) => [slug, `/folio-planches/${slug}.webp`]),
);
