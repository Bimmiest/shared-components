<script lang="ts">
  import { Dialog } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import Button from './Button.svelte';

  /**
   * A dialog over the page, for the input of one thing. It is open while it is
   * mounted: the page mounts it for the URL of the dialog, and `onclose` goes
   * back to the URL below it. Escape, the close button and a press outside call
   * `onclose`. The focus goes to the first field and stays in the dialog, and
   * goes back when it closes.
   *
   * It is not in the HTML of the server, so a page shows the same content
   * without it until the script runs.
   */
  let {
    title,
    onclose,
    children,
  }: {
    title: string;
    onclose: () => void;
    children: Snippet;
  } = $props();

  let content = $state<HTMLElement | null>(null);

  /** The first control is the close button, and a person came for the field. */
  function focusField(event: Event): void {
    const field = content?.querySelector('input');
    if (!field) return;
    event.preventDefault();
    field.focus();
  }
</script>

<Dialog.Root
  bind:open={
    () => true,
    () => {
      onclose();
    }
  }
>
  <Dialog.Portal>
    <Dialog.Overlay>
      {#snippet child({ props })}<div {...props} class="scrim"></div>{/snippet}
    </Dialog.Overlay>
    <Dialog.Content bind:ref={content} onOpenAutoFocus={focusField}>
      {#snippet child({ props })}
        <div {...props} class="modal">
          <div class="head">
            <Dialog.Title>
              {#snippet child({ props: titleProps })}<h2 {...titleProps}>{title}</h2>{/snippet}
            </Dialog.Title>
            <Dialog.Close>
              {#snippet child({ props: closeProps })}
                <Button {...closeProps} tone="quiet" icon="close" iconOnly>Close</Button>
              {/snippet}
            </Dialog.Close>
          </div>
          {@render children()}
        </div>
      {/snippet}
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>

<style>
  .scrim {
    position: fixed;
    inset: 0;
    z-index: 50;
    background: var(--scrim);
  }
  .modal {
    position: fixed;
    top: 50%;
    left: 50%;
    z-index: 51;
    display: grid;
    gap: 16px;
    width: min(480px, calc(100vw - 32px));
    max-height: calc(100dvh - 32px);
    padding: 16px 24px 24px;
    border: 1px solid var(--line);
    border-radius: var(--radius-large);
    background: var(--overlay);
    box-shadow: var(--shadow);
    color: var(--ink);
    overflow: auto;
    translate: -50% -50%;
  }
  .modal:focus-visible {
    outline: none;
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  h2 {
    margin: 0;
    font-size: var(--text-lg);
  }
  @media (prefers-reduced-motion: no-preference) {
    .scrim {
      animation: appear var(--fast) ease;
    }
    .modal {
      animation: appear var(--slow) ease;
    }
    @keyframes appear {
      from {
        opacity: 0;
      }
    }
  }
</style>
