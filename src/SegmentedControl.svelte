<script lang="ts">
  /**
   * A choice of one value from a few, in a box. To open another view, use
   * `Tabs`. Each segment is a native radio button, so the arrow keys work, and
   * a form sends `name` with no script.
   *
   * `onchange` gets each value that the person chooses, and the owner gives
   * the new `value`.
   */
  interface Option {
    readonly value: string;
    readonly label: string;
    readonly disabled?: boolean | undefined;
  }

  const id = $props.id();
  let {
    label,
    value,
    options,
    name = id,
    onchange,
  }: {
    label: string;
    value: string;
    options: readonly Option[];
    name?: string;
    onchange?: (value: string) => void;
  } = $props();
</script>

<div class="segments" role="radiogroup" aria-label={label}>
  {#each options as option (option.value)}
    <label class="segment">
      <input
        class="sr-only"
        type="radio"
        {name}
        value={option.value}
        checked={option.value === value}
        disabled={option.disabled}
        onchange={() => onchange?.(option.value)}
      />
      {option.label}
    </label>
  {/each}
</div>

<style>
  .segments {
    display: inline-flex;
    flex-wrap: wrap;
    max-width: 100%;
    border: 1px solid var(--line-control);
    border-radius: var(--radius);
    background: var(--raised);
  }
  .segment {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-height: 34px;
    padding: 0 12px;
    border-radius: calc(var(--radius) - 1px);
    color: var(--ink-muted);
    font-size: var(--text-sm);
    cursor: pointer;
  }
  .segment:hover {
    color: var(--ink);
  }
  .segment:has(:checked) {
    background: var(--tint-strong);
    color: var(--on-tint);
    font-weight: 600;
  }
  .segment:has(:disabled) {
    cursor: not-allowed;
    opacity: 0.6;
  }
  .segment:has(:focus-visible) {
    outline: 2px solid var(--focus);
    outline-offset: 2px;
  }
  @media (pointer: coarse) {
    .segment {
      min-height: 44px;
    }
  }
</style>
