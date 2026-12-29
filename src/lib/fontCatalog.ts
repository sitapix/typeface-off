import type { Font } from './fonts';
import generatedFonts from './fonts';
import { localFonts } from './localFonts';
import { localGeneratedFonts } from './localFonts.generated';

// Merge self-hosted (local) fonts with the generated Bunny/Fontsource set.
// Precedence: manual localFonts > YAML-generated local fonts > Bunny/Fontsource
// catalog. A self-hosted family overrides a same-named catalog font.
const localAll: Font[] = [
  ...localFonts,
  ...localGeneratedFonts.filter(
    (g) => !localFonts.some((m) => m.family === g.family)
  )
];
const localFamilies = new Set(localAll.map((f) => f.family));

// Self-hosted URLs stay root-relative here (e.g. /fonts/x.ttf); `staticUrl`
// adds the base path where a link is rendered.
export const fonts: Font[] = [
  ...localAll,
  ...generatedFonts.filter((f) => !localFamilies.has(f.family))
];

const byFamily = new Map(fonts.map((f) => [f.family, f]));

/** O(1) lookup of a catalog font by exact family name. */
export function getFontByFamily(family: string | undefined): Font | undefined {
  return family ? byFamily.get(family) : undefined;
}
