<script lang="ts">
  /**
   * How much of a limit is used: a label, the measure as a text such as
   * "$0.05 of $0.30", and a bar. A value over the limit fills the bar.
   */
  let { label, value, max, text }: { label: string; value: number; max: number; text: string } = $props();

  const now = $derived(Math.min(value, max));
</script>

<div class="meter">
  <span class="label">{label}</span>
  <span class="text">{text}</span>
  <div
    class="track"
    role="meter"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={max}
    aria-valuenow={now}
    aria-valuetext={text}
  >
    <!-- An attribute and not a style: a strict Content Security Policy refuses a style in the page of the server. -->
    <svg width="100%" height="6" aria-hidden="true"><rect width="{max > 0 ? (now / max) * 100 : 0}%" height="6" /></svg>
  </div>
</div>

<style>
  .meter {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 4px 12px;
    min-width: 0;
    font-size: var(--text-sm);
  }
  .label {
    color: var(--ink-muted);
  }
  .text {
    font-variant-numeric: tabular-nums;
  }
  .track {
    grid-column: 1 / -1;
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--raised);
  }
  svg {
    display: block;
    fill: var(--link);
  }
</style>
