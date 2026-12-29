<script lang="ts">
import {
  Header,
  SearchBar,
  FontTable,
  Sidebar,
  Controls,
  FontSizeSlider,
  AppFrame,
  FontPreview,
  FontColumn,
  SpecimenEditor,
  CategoryFilter,
  ListEmptyState,
  getFontByFamily
} from '#lib';
import { filterFonts } from '#lib/filterFonts.ts';
import {
  CATEGORY_FILTERS,
  type CategoryFilter as CategoryValue
} from '#lib/categories.ts';
import {
  fontSize,
  fontFamily,
  fontFamilyRight,
  searchTerm,
  ligatures,
  editMode,
  DEFAULT_TEXT
} from '#lib/store.svelte.ts';

let { data } = $props();

let selectedCategory = $state<CategoryValue>('all');

const fonts = $derived(
  filterFonts(data.fonts, {
    term: searchTerm.value,
    category: selectedCategory
  })
);

// Edit mode swaps the specimen for the one editable specimen (the SSOT). Mono
// keeps its in-place code editing, so only collapse for text fonts.
const textEditing = $derived(
  editMode.value && getFontByFamily(fontFamily.value)?.category !== 'mono'
);
</script>

<AppFrame>
  {#snippet header()}
    <Header />
  {/snippet}

  {#snippet sidebar()}
    <Sidebar>
      {#snippet pinned()}
        <!-- Live preview of the selected font, kept in view while you scroll the
             list. The full-size preview lives in the main area (drawer closed). -->
        <div class="h-40">
          <FontPreview
            class="overflow-hidden rounded-lg"
            fontSize={fontSize.value}
            family={fontFamily.value}
            category={getFontByFamily(fontFamily.value)?.category}
            ligatures={ligatures.value} />
        </div>
        <!-- Size is adjustable here too: the top Controls bar is hidden behind
             this drawer, so resize while scrolling the list. -->
        <FontSizeSlider class="mt-3 w-full" />
      {/snippet}
      <SearchBar />
      <CategoryFilter
        class="my-2"
        categories={CATEGORY_FILTERS}
        selected={selectedCategory}
        onselect={(id) => (selectedCategory = id)} />
      {#if fonts.length}
        <FontTable fonts={fonts} />
      {:else}
        <!-- No font matches the search/type filter. Name the miss and hand back
             the two levers that caused it. -->
        <ListEmptyState
          term={searchTerm.value}
          categoryLabel={selectedCategory !== 'all'
            ? CATEGORY_FILTERS.find((c) => c.id === selectedCategory)?.label
            : undefined}
          onclearSearch={() => (searchTerm.value = '')}
          onresetCategory={() => (selectedCategory = 'all')} />
      {/if}
    </Sidebar>
  {/snippet}

  {#snippet pageHeader()}
    <!-- One compact toolbar at every width. The specimen scheme and size stay
         visible; lower-frequency toggles live behind the options button. -->
    <Controls compact category={selectedCategory} />
  {/snippet}

  {#if textEditing}
    <!-- edit mode: the one editable specimen (SSOT); read-only specimens
         elsewhere update live as you type. -->
    <div class="bg-surface-50-950 h-full p-4">
      <h1 class="sr-only">Edit your sample</h1>
      <SpecimenEditor seedHtml={DEFAULT_TEXT} class="h-full" />
    </div>
  {:else}
    <div class="preview-shell bg-surface-50-950 h-full p-3 sm:p-4">
      <h1 class="sr-only">Browse fonts</h1>
      <div
        class={[
          'preview-grid grid h-full min-h-0 gap-3 sm:gap-4',
          { 'has-compare': Boolean(fontFamilyRight.value) }
        ]}>
        <div class="flex min-h-0">
          <FontColumn
            font={getFontByFamily(fontFamily.value)}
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
  {/if}
</AppFrame>

<style>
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
