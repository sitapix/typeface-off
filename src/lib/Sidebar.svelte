<script lang="ts">
import type { Snippet } from 'svelte';
import { menuOpen } from '#lib/store.svelte.ts';

// `pinned` (optional) stays fixed at the top of the mobile drawer while the rest
// scrolls — e.g. Browse pins a live preview of the selected font above the list.
// `drawer` (default true) is the mobile slide-in behaviour. A page with no mobile
// entry point for the sidebar (the Game: filters are inline and the header omits
// the menu toggle) passes `drawer={false}` so the rail is desktop-only rather
// than an unreachable, redundant off-screen overlay (and a phantom landmark).
let {
  children,
  pinned,
  drawer = true
}: { children?: Snippet; pinned?: Snippet; drawer?: boolean } = $props();

let scroller: HTMLDivElement;

export function scrollToTop() {
  scroller?.scrollTo({ top: 0, behavior: 'smooth' });
}
</script>

<!-- Mobile: full-width drawer that slides over the content (close via the header
     toggle, which becomes an ✕ while open). Desktop (lg): static in-flow column.
     With drawer=false there's no mobile presence at all — the rail exists only
     from lg up (no off-screen overlay, no duplicate landmark). -->
<aside
  id="app-sidebar"
  aria-label="Sidebar"
  class={[
    drawer
      ? 'bg-surface-100-900 absolute z-20 flex h-full w-screen min-w-0 flex-col overflow-hidden shadow-xl transition-[transform,visibility] duration-200 ease-out xl:visible xl:static xl:w-full xl:translate-x-0 xl:shadow-none'
      : 'bg-surface-100-900 hidden h-full w-full min-w-0 flex-col overflow-hidden xl:flex',
    drawer && !menuOpen.value && 'invisible -translate-x-full'
  ]}>
  {#if pinned}
    <!-- Fixed at the top of the drawer; only when a drawer is actually used (mobile). -->
    <div class="shrink-0 p-4 pb-2 xl:hidden">
      {@render pinned()}
    </div>
  {/if}
  <div
    bind:this={scroller}
    class="flex min-w-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain p-4">
    {@render children?.()}
    <!-- Keep the attribution in the scroll flow. On short laptops the bracket
         and font list should get the full rail height before this note. -->
    <footer
      class="border-surface-200-800 text-surface-800-200 mt-auto border-t pt-4 text-xs">
      Specimen text from <a
        class="decoration-surface-400 hover:text-primary-500 underline underline-offset-2"
        href="https://en.wikipedia.org/"
        target="_blank"
        rel="noopener noreferrer">
        Wikipedia
      </a>, licensed
      <a
        class="decoration-surface-400 hover:text-primary-500 underline underline-offset-2"
        href="https://creativecommons.org/licenses/by-sa/4.0/"
        target="_blank"
        rel="noopener noreferrer">
        CC BY-SA 4.0
      </a>.
    </footer>
  </div>
</aside>
