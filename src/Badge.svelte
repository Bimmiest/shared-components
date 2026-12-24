<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from './icons.ts';
  import type { BadgeTone } from './tones.ts';

  /**
   * A short label of a state. The tone is the job of the colour: `live` runs
   * now, `mark` needs a person, `danger` stopped or failed, `critical` is the
   * worst of these, `tint` is a selection, and `neutral` is the rest. The
   * label gives the state. The icon or the dot before it is decoration, and
   * the dot of `live` pulses.
   */
  let {
    tone = 'neutral',
    icon,
    dot = false,
    children,
  }: { tone?: BadgeTone; icon?: IconName; dot?: boolean; children: Snippet } = $props();
</script>

<!-- No space before the label: it becomes a part of the text. -->
<span class={['badge', tone, { dot }]}>
  {#if icon}<Icon name={icon} size={12} />{/if}{@render children()}
</span>

<style>
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 0 7px;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: var(--surface);
    color: var(--ink-muted);
    font-size: var(--text-xs);
    font-weight: 550;
    line-height: 18px;
    white-space: nowrap;
  }
  /* Drawn by CSS, so a screen reader reads the label only. */
  .dot::before {
    content: '';
    flex: none;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
  .tint {
    background: var(--tint-strong);
    border-color: transparent;
    color: var(--on-tint);
  }
  .live {
    background: var(--live-soft);
    border-color: transparent;
    color: var(--on-live-soft);
  }
  .mark {
    background: var(--mark-soft);
    border-color: transparent;
    color: var(--on-mark-soft);
  }
  .danger {
    background: var(--danger-soft);
    border-color: transparent;
    color: var(--danger);
  }
  .critical {
    background: var(--danger);
    border-color: var(--danger);
    color: var(--on-danger);
  }
  @media (prefers-reduced-motion: no-preference) {
    .live.dot::before {
      animation: pulse 1.6s ease-in-out infinite;
    }
    @keyframes pulse {
      50% {
        opacity: 0.35;
      }
    }
  }
</style>
