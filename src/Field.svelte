<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';

  /**
   * A text field with its label above it. `hint` is a line of help, and
   * `error` says how to correct the value: a screen reader reads the two with
   * the field. `after` is a small control at the end of the field. Each other
   * prop goes to the `<input>`. For a secret, use `SecretField`.
   */
  interface Props extends Omit<HTMLInputAttributes, 'class' | 'style' | 'id'> {
    label: string;
    name: string;
    hint?: string | undefined;
    error?: string | undefined;
    after?: Snippet;
  }

  let { label, name, type = 'text', hint, error, after, ...rest }: Props = $props();
  const id = $props.id();
  const about = $derived([hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' '));
</script>

<div class="field">
  <label for={id}>{label}</label>
  <span class="control">
    <input
      {id}
      {name}
      {type}
      class={{ short: after }}
      aria-describedby={about || undefined}
      aria-invalid={error ? true : undefined}
      {...rest}
    />
    {#if after}<span class="after">{@render after()}</span>{/if}
  </span>
  {#if hint}<span class="hint" id="{id}-hint">{hint}</span>{/if}
  {#if error}<span class="error" id="{id}-error" role="alert">{error}</span>{/if}
</div>

<style>
  .field {
    display: grid;
    gap: 4px;
    min-width: 0;
    font-size: var(--text-sm);
  }
  label {
    font-weight: 600;
  }
  .control {
    position: relative;
    display: grid;
  }
  input {
    width: 100%;
    min-width: 0;
    min-height: 36px;
    padding: 4px 12px;
    border: 1px solid var(--line-control);
    border-radius: var(--radius);
    background: var(--surface);
    color: var(--ink);
    font: inherit;
    font-size: var(--text-md);
  }
  input[aria-invalid] {
    border-color: var(--danger);
  }
  /* The room of the control at the end. */
  .short {
    padding-right: calc(32px + 12px);
  }
  .after {
    position: absolute;
    inset: 0 1px 0 auto;
    display: flex;
    align-items: center;
  }
  .hint {
    color: var(--ink-muted);
  }
  .error {
    color: var(--danger);
  }
  @media (pointer: coarse) {
    /* iOS zooms in on a field with smaller text. */
    input {
      min-height: 44px;
      font-size: var(--text-lg);
    }
  }
</style>
