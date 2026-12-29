import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  server: { open: true, port: 9000 },
  plugins: [
    tailwindcss(),
    sveltekit({
      // For a GitHub Pages *project* site (you.github.io/REPO) build with
      // BASE_PATH=/REPO so asset + self-hosted-font URLs resolve. Defaults to ''
      // (root): correct for a user/org page or a custom domain.
      paths: { base: (process.env.BASE_PATH ?? '') as '' | `/${string}` },
      prerender: {
        // The note specimen (NotePreview.svelte) has decorative in-prose links
        // (#kola, #caffeine) with no real target — they exist to show how a
        // hyperlink renders in body text. Warn instead of failing the build.
        handleMissingId: 'warn'
      },

      adapter: adapter()
    })
  ]
});
