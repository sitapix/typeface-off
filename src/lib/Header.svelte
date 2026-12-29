<script lang="ts">
import { resolve } from '$app/paths';
import { page } from '$app/state';
import { Icon, Logo, ThemePicker, ThemeSwitch } from '#lib';
import { menuOpen } from '#lib/store.svelte.ts';

// `showMenu` controls the mobile hamburger. Pages without a mobile drawer
// (e.g. the game, whose filters are surfaced inline) pass showMenu={false}.
// `onhome` lets a page act on a click of the logo / Game link when you're
// already on the home route (otherwise a no-op) — the game uses it to escape a
// finished result instead of leaving the logo feeling dead.
let { showMenu = true, onhome }: { showMenu?: boolean; onhome?: () => void } =
  $props();

// `resolve` adds the base path so links work on a GitHub Pages project site
// (you.github.io/REPO) as well as a root/custom-domain deploy.
const homeHref = resolve('/');
const links = [
  { id: '/', href: homeHref, label: 'Game' },
  { id: '/browse', href: resolve('/browse'), label: 'Browse' },
  { id: '/about', href: resolve('/about'), label: 'About' }
];

// Match on route id, not URL: prerendered hrefs are relative to the page, so
// comparing them to the pathname would leave the active link unmarked in HTML.
const isHome = $derived(page.route.id === '/');

// On the home route the home links would just re-navigate to the current URL
// (a no-op). Hand that click to the page instead, if it wants it.
function handleHomeNav(event: MouseEvent) {
  if (isHome && onhome) {
    event.preventDefault();
    onhome();
  }
}
</script>

<div
  class="border-surface-200-800 bg-surface-100-900 flex min-h-16 flex-row items-center justify-between gap-3 border-b px-4 py-2 sm:px-5">
  <div class="flex min-w-0 items-center gap-2 sm:gap-3">
    {#if showMenu}
      <button
        class="btn-icon preset-tonal-surface xl:hidden"
        onclick={() => (menuOpen.value = !menuOpen.value)}
        aria-label={menuOpen.value ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen.value}
        aria-controls="app-sidebar">
        <Icon name={menuOpen.value ? 'x' : 'menu'} size={24} />
      </button>
    {/if}
    <a href={homeHref} aria-label="TypefaceOff home" onclick={handleHomeNav}>
      <Logo class="text-xl sm:text-2xl" />
    </a>
  </div>

  <!-- Desktop primary nav. On mobile these live in the bottom tab bar
       (BottomNav), keeping the top strip uncrowded so the appearance controls
       never clip off the right edge. -->
  <nav class="hidden items-center gap-1 sm:gap-2 lg:flex">
    {#each links as link (link.href)}
      <a
        href={link.href}
        onclick={(e) => {
          if (link.id === '/') handleHomeNav(e);
        }}
        aria-current={page.route.id === link.id ? 'page' : undefined}
        class="btn btn-sm {page.route.id === link.id
          ? 'preset-tonal-primary'
          : 'hover:preset-tonal-surface'}">
        {link.label}
      </a>
    {/each}
  </nav>

  <div class="flex items-center gap-2">
    <a
      href="https://github.com/sitapix/typeface-off"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="TypefaceOff on GitHub"
      title="View source on GitHub"
      class="btn-icon preset-tonal-surface hidden md:inline-flex">
      <Icon name="github" size={22} />
    </a>
    <ThemePicker />
    <ThemeSwitch />
  </div>
</div>
