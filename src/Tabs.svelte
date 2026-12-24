<script lang="ts">
  import { Tabs } from 'bits-ui';
  import type { Snippet } from 'svelte';

  /**
   * A switch between two views or more of one thing, as tabs. For a choice of
   * one value, use `SegmentedControl`. The arrow keys move between the tabs, and a screen reader says which tab is
   * selected. `panel` renders the view of the selected tab only. A tab with
   * `disabled` cannot be selected: the view says why.
   *
   * `onchange` gets each tab that the person selects, and the owner gives
   * the new `value`.
   */
  interface Option {
    readonly value: string;
    readonly label: string;
    readonly disabled?: boolean | undefined;
  }

  let {
    label,
    value,
    options,
    onchange,
    panel,
  }: {
    label: string;
    value: string;
    options: readonly Option[];
    onchange: (value: string) => void;
    panel: Snippet<[string]>;
  } = $props();
</script>

<Tabs.Root
  {value}
  onValueChange={(next: string) => {
    onchange(next);
  }}
>
  <Tabs.List aria-label={label}>
    {#snippet child({ props })}
      <div {...props} class="list">
        {#each options as option (option.value)}
          <Tabs.Trigger value={option.value} disabled={option.disabled ?? false}>
            {#snippet child({ props: triggerProps })}
              <button {...triggerProps} class="tab">{option.label}</button>
            {/snippet}
          </Tabs.Trigger>
        {/each}
      </div>
    {/snippet}
  </Tabs.List>
  {#each options as option (option.value)}
    <Tabs.Content value={option.value}>
      {#snippet child({ props })}
        <div {...props} class="panel">
          {#if option.value === value}{@render panel(option.value)}{/if}
        </div>
      {/snippet}
    </Tabs.Content>
  {/each}
</Tabs.Root>

<style>
  /* A long list goes on a second line, and does not widen the page. */
  .list {
    display: flex;
    flex-wrap: wrap;
    border-bottom: 1px solid var(--line);
  }
  .tab {
    min-height: 36px;
    margin-bottom: -1px;
    padding: 4px 12px;
    border: 0;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--ink-muted);
    font: inherit;
    cursor: pointer;
  }
  .tab:hover:not(:disabled) {
    color: var(--ink);
  }
  .tab[aria-selected='true'] {
    border-bottom-color: var(--link);
    color: var(--ink);
    font-weight: 600;
  }
  .tab:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
  .tab:focus-visible {
    outline: 2px solid var(--focus);
    outline-offset: -2px;
  }
  @media (pointer: coarse) {
    .tab {
      min-height: 44px;
    }
  }
  /* One column that cannot grow past the tabs: a long line of code scrolls in its own block. */
  .panel {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    margin-top: 12px;
  }
  /* Bits UI hides each panel that is not selected, and the grid above must not show it again. */
  .panel[hidden] {
    display: none;
  }
  .panel:focus-visible {
    outline: 2px solid var(--focus);
    outline-offset: 2px;
  }
</style>
