<script lang="ts">
import type { Font } from '#lib/fonts.ts';
import FontHeader from './FontHeader.svelte';
import FontPreview from './FontPreview.svelte';

// A font header + its specimen — the repeated unit in Browse and the detail
// page's two-column (main + compare) layouts. The caller owns the surrounding
// column/grid; this is just the header-over-preview pair.
let {
  font,
  fontSize = 20,
  ligatures = true,
  previewClass = 'min-h-0 flex-1 overflow-hidden rounded-lg',
  class: className = ''
}: {
  font?: Font;
  fontSize?: number;
  ligatures?: boolean;
  previewClass?: string;
  class?: string;
} = $props();
</script>

<div class="flex min-h-0 flex-1 flex-col gap-3 {className}">
  <FontHeader font={font} />
  <FontPreview
    class={previewClass}
    fontSize={fontSize}
    family={font?.family}
    category={font?.category}
    ligatures={ligatures} />
</div>
