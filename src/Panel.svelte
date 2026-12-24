<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { IconName } from './icons.ts';
  import Icon from './Icon.svelte';

  /**
   * A block of a page on a surface, with a head when it has a title. The
   * heading is an `h2`, because the `h1` is the title of the page. `level`
   * changes that. `actions` go at the end of the head, and `id` is the target
   * of a link to the panel. `flush` gives the body no padding, for a table
   * that reaches the edges.
   *
   * `glyph` is a larger icon in a tile, which makes the panel a card of one
   * thing. `tone="danger"` is for an action that cannot be undone.
   */
  let {
    title,
    level = 2,
    id,
    icon,
    glyph,
    glyphTone = 'tint',
    tone,
    flush = false,
    actions,
    children,
  }: {
    title?: string;
    level?: 1 | 2 | 3;
    id?: string;
    icon?: IconName;
    glyph?: IconName;
    glyphTone?: 'tint' | 'mark' | 'neutral';
    tone?: 'danger';
    flush?: boolean;
    actions?: Snippet;
    children: Snippet;
  } = $props();
</script>

<section class={['panel', tone]} {id}>
  {#if title !== undefined}
    <div class="head">
      <div class="title">
        {#if glyph}<span class="glyph {glyphTone}"><Icon name={glyph} size={18} /></span>{/if}
        {#if icon}<Icon name={icon} size={16} />{/if}
        {#if level === 1}
          <h1 class="heading">
            {title}
          </h1>
        {:else if level === 3}
          <h3 class="heading">
            {title}
          </h3>
        {:else}
          <h2 class="heading">
            {title}
          </h2>
        {/if}
      </div>
      {#if actions}<div class="actions">{@render actions()}</div>{/if}
    </div>
  {/if}
  <div class={['body', { flush }]}>
    {@render children()}
  </div>
</section>

<style>
  .panel {
    display: flex;
    flex-direction: column;
    min-width: 0;
    border: 1px solid var(--line);
    border-radius: var(--radius-large);
    background: var(--surface);
    box-shadow: var(--shadow-low);
  }
  .danger {
    border-color: var(--danger-line);
  }
  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 12px;
    min-height: 48px;
    padding: 14px 14px 0 20px;
  }
  .head:has(+ .flush) {
    padding-bottom: 12px;
    border-bottom: 1px solid var(--line-soft);
  }
  .title {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .heading {
    margin: 0;
    font-size: var(--text-md);
    font-weight: 600;
    letter-spacing: -0.006em;
  }
  .title > :global(.icon) {
    color: var(--ink-muted);
  }
  .title:has(.glyph) {
    gap: 12px;
  }
  .glyph {
    display: grid;
    flex: none;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 9px;
    background: var(--tint);
    color: var(--on-tint);
  }
  .glyph.mark {
    background: var(--mark-soft);
    color: var(--on-mark-soft);
  }
  .glyph.neutral {
    background: var(--raised);
    color: var(--ink-muted);
  }
  h1.heading {
    font-size: var(--text-xl);
    letter-spacing: -0.02em;
  }
  .actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    flex: 1;
    gap: 14px;
    min-width: 0;
    padding: 12px 20px 20px;
  }
  .body:not(.flush):first-child {
    padding-top: 20px;
  }
  .flush {
    padding: 0;
    overflow: hidden;
    border-radius: 0 0 var(--radius-large) var(--radius-large);
  }
  /* With no head above it, the body has the round top corners of the panel too. */
  .flush:first-child {
    border-radius: var(--radius-large);
  }
  .body > :global(*) {
    max-width: 100%;
  }
  .panel :global(p) {
    margin: 0;
    max-width: 80ch;
  }
</style>
