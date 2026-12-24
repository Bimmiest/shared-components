<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { IconName } from './icons.ts';
  import Icon from './Icon.svelte';

  /**
   * A button, or a link that looks like one when it has `href`. A link goes
   * somewhere, and a button does something: the element follows the job.
   *
   * - `primary`: the one main action of a view.
   * - `secondary`: each other action.
   * - `danger`: an action that deletes.
   * - `quiet`: an action with no edge, for a bar of controls.
   *
   * Each other prop goes to the element, so a primitive of Bits UI can give
   * its props through a `child` snippet. `formaction` sends the form of a
   * submit button to a different action, with no check of its fields.
   *
   * `iconOnly` shows the icon and not the text, for a small control in a row.
   * The text stays the name of the control for a screen reader.
   */
  interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'style'> {
    tone?: 'primary' | 'secondary' | 'danger' | 'quiet';
    icon?: IconName;
    /** Makes the button a link to this path, which `resolve()` made. */
    href?: string;
    type?: 'button' | 'submit';
    name?: string;
    value?: string;
    disabled?: boolean;
    formaction?: string;
    iconOnly?: boolean;
    children: Snippet;
    [data: `data-${string}`]: unknown;
  }

  let {
    tone = 'secondary',
    icon,
    href,
    type = 'button',
    name,
    value,
    disabled,
    formaction,
    iconOnly = false,
    children,
    ...rest
  }: Props = $props();
</script>

{#if href === undefined}
  <button
    class={['button', tone, { 'icon-only': iconOnly }]}
    {type}
    {name}
    {value}
    {disabled}
    {formaction}
    formnovalidate={formaction === undefined ? undefined : true}
    {...rest}
  >
    {#if icon}<Icon name={icon} />{/if}
    <span class={{ 'sr-only': iconOnly }}>{@render children()}</span>
  </button>
{:else}
  <a class={['button', tone, { 'icon-only': iconOnly }]} {href} {...rest}>
    {#if icon}<Icon name={icon} />{/if}
    <span class={{ 'sr-only': iconOnly }}>{@render children()}</span>
  </a>
{/if}

<style>
  /* The label names a button, so its edge is the quiet line and a low
     lift. A field keeps the edge of a control. */
  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 36px;
    padding: 6px 14px;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
    box-shadow: var(--shadow-low);
    color: var(--ink);
    font: inherit;
    font-size: var(--text-sm);
    font-weight: 550;
    line-height: 1.3;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition:
      background var(--fast) ease,
      border-color var(--fast) ease,
      box-shadow var(--fast) ease,
      color var(--fast) ease;
  }
  .button:hover {
    border-color: var(--line-control);
    background: var(--raised);
  }
  .button:active:not(:disabled) {
    transform: translateY(0.5px);
  }
  .primary {
    background: var(--action);
    border-color: var(--action);
    box-shadow: var(--highlight), var(--shadow-low);
    color: var(--on-action);
    font-weight: 600;
  }
  .primary:hover {
    background: var(--action-hover);
    border-color: var(--action-hover);
    box-shadow: var(--highlight), var(--shadow-raise);
  }
  .danger {
    color: var(--danger);
    border-color: var(--danger-line);
  }
  .danger:hover {
    border-color: var(--danger-line);
    background: var(--danger-soft);
  }
  .quiet {
    border-color: transparent;
    background: transparent;
    box-shadow: none;
    color: var(--link);
  }
  .quiet:hover {
    border-color: transparent;
    background: var(--tint);
  }
  .icon-only {
    width: 34px;
    min-height: 34px;
    padding: 0;
  }
  /* A quiet or secondary icon is muted; a primary or danger icon keeps the colour of its tone. */
  .icon-only:not(.primary, .danger) {
    color: var(--ink-muted);
  }
  .icon-only:not(.primary, .danger):hover,
  .icon-only:not(.primary, .danger)[aria-expanded='true'] {
    color: var(--ink);
  }
  .button:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
</style>
