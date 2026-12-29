import type { EntryGenerator, PageLoad } from './$types';
import { fonts } from '#lib';
import { matchesSlug } from '#lib/slug.ts';

// List every page explicitly rather than relying on the crawler finding links.
export const entries: EntryGenerator = () =>
  fonts.map((font) => ({ slug: font.family.replace(/\s+/g, '') }));

export const load: PageLoad = ({ params }) => {
  const decodedSlug = decodeURIComponent(params.slug);
  const font = fonts.find((font) => matchesSlug(font.family, decodedSlug));
  if (font) {
    return { font };
  }
};
