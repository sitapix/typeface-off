<script lang="ts">
import { onMount } from 'svelte';
import { resolve } from '$app/paths';
import { afterNavigate } from '$app/navigation';
import {
  Icon,
  Header,
  SearchBar,
  Sidebar,
  Controls,
  AppFrame,
  FontPreview,
  FontColumn,
  SpecimenEditor,
  FontLinks,
  ListEmptyState,
  getFontByFamily
} from '#lib';
import { fontSlug } from '#lib/slug.ts';
import { lazyFont } from '#lib/lazyFont.ts';
import {
  fontSize,
  fontFamilyRight,
  menuOpen,
  searchTerm,
  ligatures,
  editMode,
  DEFAULT_TEXT
} from '#lib/store.svelte.ts';

let { data } = $props();

let sidebarComponent: { scrollToTop: () => void } | undefined;

const currentFont = $derived(data.font);

// The picker lists every font, so prerendering it would repeat the same ~290
// rows in every detail page's HTML. Render it in the browser instead; /browse
// still links to every font for crawlers and no-JS visitors.
let mounted = $state(false);
onMount(() => {
  mounted = true;
});

// Edit mode swaps the specimen for the one editable specimen (the SSOT). Mono
// keeps its in-place code editing, so only collapse for text fonts.
const textEditing = $derived(
  editMode.value && currentFont?.category !== 'mono'
);

const fonts = $derived(
  searchTerm.value
    ? data.fonts.filter((font) =>
        font.family.toLowerCase().includes(searchTerm.value.toLowerCase())
      )
    : data.fonts
);

// Landing on (or navigating between) font-detail pages opens the drawer and
// scrolls the picker to the top. afterNavigate is the idiomatic SvelteKit hook
// for a navigation side-effect — clearer intent than a state-mutating $effect,
// and it fires on the initial load too.
afterNavigate(() => {
  if (currentFont && sidebarComponent) {
    // Let the selected specimen lead on arrival. The picker opens only after
    // the user asks for it, and closes again after choosing another font.
    menuOpen.value = false;
    sidebarComponent.scrollToTop();
  }
});
</script>

<AppFrame>
  {#snippet header()}
    <Header />
  {/snippet}

  {#snippet sidebar()}
    <Sidebar bind:this={sidebarComponent}>
      {#if currentFont}
        <div class="flex flex-col gap-4">
          <nav class="flex items-center gap-2 text-sm">
            <a class="anchor" href={resolve('/browse')}>Browse</a>
            <span aria-hidden="true">&rsaquo;</span>
            <span>{currentFont.family}</span>
          </nav>
          <h1 class="h2">{currentFont.family}</h1>
          <details class="fold">
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-medium select-none [&::-webkit-details-marker]:hidden">
              <span>{currentFont.variants.length} styles</span>
              <Icon
                name="chevron"
                size={16}
                class="chevron shrink-0 opacity-60 transition-transform" />
            </summary>
            <div class="mt-2 flex flex-wrap gap-2">
              {#each currentFont.variants as variant (variant)}
                <span class="code">{variant}</span>
              {/each}
            </div>
          </details>
          <div class="h-64">
            <FontPreview
              family={currentFont.family}
              category={currentFont.category}
              fontSize={18}
              ligatures={ligatures.value} />
          </div>
          <details class="fold">
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-medium select-none [&::-webkit-details-marker]:hidden">
              <span>Download &amp; links</span>
              <Icon
                name="chevron"
                size={16}
                class="chevron shrink-0 opacity-60 transition-transform" />
            </summary>
            <div class="mt-3 flex min-w-0 flex-col gap-3">
              {#if currentFont.designer}
                <p class="min-w-0 text-sm leading-snug">
                  <span class="text-surface-800-200 block text-xs">
                    Designed by
                  </span>
                  <span class="block truncate" title={currentFont.designer}>
                    {currentFont.designer}
                  </span>
                </p>
              {/if}
              <FontLinks
                font={currentFont}
                size={17}
                details={false}
                showLabels
                shortLabels
                labelClass=""
                groupClass="preset-outlined-surface-500 self-start" />
            </div>
          </details>
        </div>
        <hr class="hr" />
      {/if}
      <SearchBar />
      {#if !fonts.length}
        <!-- Search excluded every font. The detail list filters by query only,
             so the one lever back is clearing it. -->
        <ListEmptyState
          term={searchTerm.value}
          onclearSearch={() => (searchTerm.value = '')} />
      {:else if mounted}
        <div class="table-wrap !rounded-none">
          <table class="table !rounded-none text-left !whitespace-nowrap">
            <tbody>
              {#each fonts as font (font.family)}
                <tr
                  class="hover:preset-tonal-surface {currentFont?.family ===
                  font.family
                    ? 'preset-tonal-primary'
                    : ''}">
                  <td class="max-w-[9rem] p-0 !whitespace-nowrap">
                    <a
                      href={resolve('/[slug]', { slug: fontSlug(font.family) })}
                      {@attach lazyFont(font.family)}
                      aria-current={currentFont?.family === font.family
                        ? 'page'
                        : undefined}
                      class="block truncate px-3 py-2">
                      {font.family}
                    </a>
                  </td>
                  <td class="hidden md:table-cell">
                    <button
                      class="btn btn-sm preset-outlined-surface-500 {font.family ===
                      fontFamilyRight.value
                        ? 'preset-tonal-primary'
                        : ''}"
                      aria-pressed={font.family === fontFamilyRight.value}
                      onclick={() => {
                        fontFamilyRight.value = font.family;
                      }}>
                      <Icon name="compare" size={16} />
                      <span>Compare</span>
                    </button>
                  </td>
                  <td>
                    <FontLinks font={font} details={false} />
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
    </Sidebar>
  {/snippet}

  {#snippet pageHeader()}
    <Controls compact category={currentFont?.category} />
  {/snippet}

  {#if currentFont && textEditing}
    <!-- edit mode: the one editable specimen (SSOT) -->
    <div class="bg-surface-50-950 h-full p-4">
      <SpecimenEditor seedHtml={DEFAULT_TEXT} class="h-full" />
    </div>
  {:else if currentFont}
    <div class="preview-shell bg-surface-50-950 h-full p-3 sm:p-4">
      <div
        class={[
          'preview-grid grid h-full min-h-0 gap-3 sm:gap-4',
          { 'has-compare': Boolean(fontFamilyRight.value) }
        ]}>
        <div class="flex min-h-0">
          <FontColumn
            font={currentFont}
            fontSize={fontSize.value}
            ligatures={ligatures.value} />
        </div>
        {#if fontFamilyRight.value}
          <div class="compare-column flex min-h-0 flex-col gap-3">
            <FontColumn
              font={getFontByFamily(fontFamilyRight.value)}
              fontSize={fontSize.value}
              ligatures={ligatures.value} />
            <button
              class="btn btn-sm preset-tonal-surface shrink-0 self-center"
              onclick={() => (fontFamilyRight.value = '')}>
              Clear comparison
            </button>
          </div>
        {/if}
      </div>
    </div>
  {:else}
    <div class="flex h-full flex-col items-center justify-center gap-4 p-8">
      <h2 class="h2">Font not found</h2>
      <a class="btn preset-filled-primary-500" href={resolve('/browse')}>
        Back to Browse
      </a>
    </div>
  {/if}
</AppFrame>

<style>
/* Rotate the disclosure chevron when its <details> is open. */
.fold[open] :global(.chevron) {
  transform: rotate(180deg);
}
.preview-shell {
  container-type: inline-size;
}
.preview-grid {
  grid-template-columns: minmax(0, 1fr);
}
.preview-grid.has-compare {
  grid-template-rows: repeat(2, minmax(26rem, 1fr));
  overflow: auto;
}
@container (min-width: 52rem) {
  .preview-grid.has-compare {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: minmax(0, 1fr);
    overflow: hidden;
  }
}
</style>
