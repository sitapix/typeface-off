<script lang="ts">
import type { Font } from '#lib/fonts.ts';
import FontPreview from './FontPreview.svelte';
import { editMode } from '#lib/store.svelte.ts';

// Mobile/tablet head-to-head: both fonts fill the screen (top vs bottom), tap
// the half you prefer to pick it. No scrolling, one tap, both visible at once.
// The specimen fills the whole half and is display-only (pointer-events: none)
// so the entire half is the tap target. The only chrome is a small "Tap to
// choose" chip in the corner. Game-only, so it always uses the specimen variant.
let {
  players,
  fontSize = 20,
  ligatures = true,
  showName = false,
  seed = 0,
  onpick
}: {
  players: Font[];
  fontSize?: number;
  ligatures?: boolean;
  showName?: boolean;
  /** Per-bracket counter passed to the specimen (rotates the entry). */
  seed?: number;
  onpick: (player: Font, el: HTMLElement) => void;
} = $props();

let picking = $state<number | null>(null);

// New pair arrived → clear the pick lock so the next round is tappable.
$effect(() => {
  void players;
  picking = null;
});

const pairKey = $derived(players.map((p) => p.family).join('|'));

function pick(i: number, event: MouseEvent) {
  // In edit mode the half is for typing, not picking — turn Edit off to resume
  // tapping (the in-game banner says so). Guards against a tap-to-type firing a pick.
  if (editMode.value) return;
  if (picking !== null) return;
  picking = i;
  try {
    navigator.vibrate?.(12);
  } catch {
    /* haptics unsupported — ignore */
  }
  const el = event.currentTarget as HTMLElement;
  // let the winner-flash play briefly before advancing the bracket
  setTimeout(() => onpick(players[i], el), 170);
}
</script>

<div
  class={['font-duel', { editing: editMode.value }]}
  style="touch-action: manipulation;">
  {#key pairKey}
    {#each players as font, i (font.family)}
      <button
        type="button"
        class={[
          'duel-half',
          { picking: picking === i, dimmed: picking !== null && picking !== i }
        ]}
        onclick={(e) => pick(i, e)}
        aria-label={i === 0 ? 'Choose first font' : 'Choose second font'}>
        <FontPreview
          class="duel-specimen"
          family={font.family}
          category={font.category}
          fontSize={fontSize}
          ligatures={ligatures}
          variant="specimen"
          seed={seed}
          compact={true} />

        <span class="duel-cta">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          {showName ? font.family : 'Tap to choose'}
        </span>
      </button>
    {/each}
  {/key}
</div>

<style>
.font-duel {
  position: relative;
  display: flex;
  flex: 1 1 0%;
  min-height: 0;
  height: 100%;
  flex-direction: column;
  gap: 0.55rem;
}

/* Landscape phones are wide but short: stacking two halves leaves each too short
   to read. Lay them side by side so each keeps the full (remaining) height and
   the typefaces stay legible. (Wide landscape tablets are ≥lg and use the desktop
   side-by-side layout instead, so this only catches short viewports.) */
@media (orientation: landscape) and (max-height: 600px) {
  .font-duel {
    flex-direction: row;
  }
}

/* Tablets have enough horizontal room to compare directly, even while they use
   the compact game toolbar instead of the persistent desktop rail. */
@media (min-width: 768px) {
  .font-duel {
    flex-direction: row;
  }
}

.duel-half {
  position: relative;
  flex: 1 1 0%;
  min-height: 0;
  width: 100%;
  display: block;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
  border-radius: 0.6rem;
  -webkit-tap-highlight-color: transparent;
  animation: duel-enter 0.26s ease backwards;
  transition:
    transform 0.18s ease,
    opacity 0.18s ease,
    filter 0.18s ease;
}
.duel-half:focus-visible {
  outline: 3px solid var(--color-primary-500);
  outline-offset: 2px;
}
.duel-half:nth-of-type(2) {
  animation-delay: 0.06s;
}
.duel-half:active {
  transform: scale(0.985);
}
.duel-half.picking {
  z-index: 5;
  animation: duel-pop 0.34s ease;
}
.duel-half.dimmed {
  opacity: 0.28;
  filter: saturate(0.55);
  transform: scale(0.95);
}

/* specimen fills the half */
.duel-half :global(.duel-specimen) {
  height: 100%;
}
/* When picking, the specimen is display-only so the whole half is the tap target.
   In edit mode it must receive input, so let pointer events through and stand the
   half down (no pick, no chip, no press cue — turn Edit off to tap again). */
.font-duel:not(.editing) .duel-half :global(.duel-specimen) {
  pointer-events: none;
}
.font-duel.editing .duel-cta {
  display: none;
}
.font-duel.editing .duel-half {
  cursor: default;
}
.font-duel.editing .duel-half:active {
  transform: none;
}

/* compact cue tucked into the window title-bar, right of the URL — out of the
   article body entirely */
/* Quiet, theme-independent chip: a frosted neutral pill that recedes against
   the specimen (and never clashes with the bold preview colour schemes). Dark
   enough that white text clears AA on light and dark grounds alike. */
.duel-cta {
  position: absolute;
  top: 0.5rem;
  right: 0.6rem;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  max-width: calc(100% - 1.2rem);
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  color: #fff;
  background: rgba(0, 0, 0, 0.68);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.duel-cta svg {
  opacity: 0.8;
}

@keyframes duel-enter {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes duel-pop {
  0% {
    transform: scale(1);
  }
  40% {
    transform: scale(1.03);
  }
  100% {
    transform: scale(1);
  }
}
</style>
