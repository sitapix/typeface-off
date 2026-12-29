<script lang="ts">
import { asset, resolve } from '$app/paths';
import { AppFrame, Header, Icon } from '#lib';
import { QUICK_SIZE } from '#lib/roster.ts';
import { CATEGORIES } from '#lib/categories.ts';

let { data } = $props();

// Live numbers so the copy never goes stale as the catalog grows. Deduped by
// family (a self-hosted font overriding a catalog one counts once), matching the
// font-list page.
const familyCount = $derived(new Set(data.fonts.map((f) => f.family)).size);
const categoryNames = CATEGORIES.map((c) => c.label.toLowerCase()).join(', ');
const categoryCount = CATEGORIES.length;
</script>

<svelte:head>
  <title>About · TypefaceOff</title>
  <meta
    name="description"
    content="TypefaceOff is a bracket game for picking a typeface. Every font in it is open-licensed and free to use." />
</svelte:head>

<AppFrame>
  {#snippet header()}
    <Header showMenu={false} />
  {/snippet}

  <div class="bg-surface-50-950 h-full overflow-auto">
    <article class="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16 lg:py-20">
      <header class="max-w-[68ch]">
        <h1
          class="text-4xl font-bold tracking-[-0.03em] text-balance sm:text-5xl">
          Pick a font without the endless scroll.
        </h1>
        <p class="mt-5 text-lg leading-relaxed text-pretty sm:text-xl">
          TypefaceOff turns a crowded catalog into a series of simple choices.
          Compare two fonts, pick one, and keep going until a winner remains.
        </p>
      </header>

      <dl
        class="border-surface-200-800 mt-10 grid grid-cols-1 border-y sm:grid-cols-3">
        <div class="py-5 sm:pr-6">
          <dt class="text-surface-800-200 text-sm">Open-source families</dt>
          <dd class="mt-1 text-2xl font-semibold tabular-nums">
            {familyCount}
          </dd>
        </div>
        <div
          class="border-surface-200-800 border-t py-5 sm:border-t-0 sm:border-l sm:px-6">
          <dt class="text-surface-800-200 text-sm">Type categories</dt>
          <dd class="mt-1 text-2xl font-semibold tabular-nums">
            {categoryCount}
          </dd>
        </div>
        <div
          class="border-surface-200-800 border-t py-5 sm:border-t-0 sm:border-l sm:pl-6">
          <dt class="text-surface-800-200 text-sm">Game format</dt>
          <dd class="mt-1 text-2xl font-semibold">Two at a time</dd>
        </div>
      </dl>

      <section class="mt-14 max-w-[68ch] sm:mt-16">
        <h2 class="text-2xl font-semibold tracking-tight">
          Every font is free to use
        </h2>
        <p class="mt-4 leading-relaxed">
          Every font in the game is open source. Most use the SIL Open Font
          License; a few use MIT or Apache. Each detail page names the license
          and designer, then links to the source.
        </p>
      </section>

      <section class="mt-14 sm:mt-16">
        <div class="max-w-[68ch]">
          <h2 class="text-2xl font-semibold tracking-tight">
            Choose your pace
          </h2>
          <p class="mt-4 leading-relaxed">
            Play one category at a time ({categoryNames}), then choose the
            bracket that fits the time you have.
          </p>
        </div>

        <dl class="border-surface-200-800 mt-7 grid border-y sm:grid-cols-2">
          <div class="py-6 sm:pr-8">
            <dt class="flex flex-wrap items-baseline gap-2">
              <span class="text-xl font-semibold">Quick</span>
              <span class="text-surface-800-200 text-sm">Top {QUICK_SIZE}</span>
            </dt>
            <dd class="mt-3 max-w-[44ch] leading-relaxed">
              The {QUICK_SIZE} most popular Google Fonts in that category. Fast to
              play, with mostly familiar names.
            </dd>
          </div>
          <div
            class="border-surface-200-800 border-t py-6 sm:border-t-0 sm:border-l sm:pl-8">
            <dt class="flex flex-wrap items-baseline gap-2">
              <span class="text-xl font-semibold">Full</span>
              <span class="text-surface-800-200 text-sm">
                Everything + favorites
              </span>
            </dt>
            <dd class="mt-3 max-w-[44ch] leading-relaxed">
              Popular picks, self-hosted fonts Google does not have, and unusual
              favorites added by hand.
            </dd>
          </div>
        </dl>
      </section>

      <section
        class="border-surface-200-800 mt-14 flex flex-col gap-5 border-t pt-8 sm:mt-16 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[52ch]">
          <h2 class="text-2xl font-semibold tracking-tight">See every name</h2>
          <p class="text-surface-800-200 mt-3 leading-relaxed">
            Open the plain A-Z list of all {familyCount} families, one per line.
          </p>
        </div>
        <a
          href={asset('font-names.html')}
          target="_blank"
          rel="noopener noreferrer"
          class="btn preset-tonal-surface shrink-0 gap-2 self-start sm:self-auto">
          <span>Open font list</span>
          <Icon name="external" size={18} />
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </section>

      <div class="mt-10 flex flex-wrap gap-3">
        <a href={resolve('/')} class="btn preset-filled-primary-500">
          Play the game
        </a>
        <a href={resolve('/browse')} class="btn preset-tonal-surface">
          Browse fonts
        </a>
      </div>
    </article>
  </div>
</AppFrame>
