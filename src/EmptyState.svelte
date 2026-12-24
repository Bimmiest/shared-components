<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { IconName } from './icons.ts';
  import Icon from './Icon.svelte';

  /**
   * What a view shows when it has nothing to list: an icon, a title, a
   * sentence that says what will be here, and the next step in `actions`. A
   * screen reader reads it when it comes in (`role="status"`).
   */
  let { icon, title, actions, children }: { icon: IconName; title: string; actions?: Snippet; children?: Snippet } =
    $props();
</script>

<div class="empty" role="status">
  <span class="glyph"><Icon name={icon} size={24} /></span>
  <p class="title">{title}</p>
  {#if children}<p class="text">{@render children()}</p>{/if}
  {#if actions}<div class="actions">{@render actions()}</div>{/if}
</div>

<style>
  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 32px 24px;
    text-align: center;
  }
  .glyph {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border-radius: var(--radius-large);
    background: var(--raised);
    color: var(--ink-muted);
  }
  .title,
  .text {
    margin: 0;
  }
  .title {
    font-size: var(--text-md);
    font-weight: 600;
  }
  .text {
    max-width: 52ch;
    color: var(--ink-muted);
    font-size: var(--text-sm);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    margin-top: 8px;
  }
</style>
