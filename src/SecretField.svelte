<script lang="ts">
  import { onMount } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Button from './Button.svelte';
  import Field from './Field.svelte';

  /**
   * The field of a secret: it hides the text, and a button shows it while the
   * person checks what they pasted. It has no `value`, because a page never
   * gets a secret back. With no script, there is no button.
   */
  interface Props extends Omit<HTMLInputAttributes, 'class' | 'style' | 'id' | 'type' | 'value'> {
    label: string;
    name: string;
    hint?: string | undefined;
    error?: string | undefined;
  }

  let props: Props = $props();
  let shown = $state(false);
  let ready = $state(false);

  onMount(() => {
    ready = true;
  });
</script>

{#snippet toggle()}
  {#if ready}
    <Button
      tone="quiet"
      icon={shown ? 'eye-off' : 'eye'}
      iconOnly
      onclick={() => {
        shown = !shown;
      }}
    >
      {shown ? 'Hide' : 'Show'} the text
    </Button>
  {/if}
{/snippet}

<Field autocomplete="off" spellcheck={false} {...props} type={shown ? 'text' : 'password'} after={toggle} />
