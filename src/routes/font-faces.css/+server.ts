import { fonts } from '#lib/fontCatalog.ts';
import { buildFontFaceCss } from '#lib/fontFaces.ts';

export const prerender = true;

// `.` keeps self-hosted srcs relative to this stylesheet (./fonts/x.woff2), so
// they resolve under any base path.
export function GET() {
  return new Response(buildFontFaceCss(fonts, '.'), {
    headers: { 'content-type': 'text/css' }
  });
}
