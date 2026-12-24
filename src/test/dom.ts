/**
 * Test support for a component: a render in the DOM of jsdom. A test file that
 * uses it starts with the pragma `// @vitest-environment jsdom`. The test
 * asserts the role, the name and the state of a control, and never its look.
 */
import { act, cleanup, render, setup } from '@testing-library/svelte';
import { createRawSnippet, type Component } from 'svelte';
import { onTestFinished } from 'vitest';

/** Renders `component` with `props`, and removes it when the test ends. */
export async function renderComponent<Props extends object>(component: Component<Props>, props: NoInfer<Props>) {
  await setup();
  onTestFinished(async () => {
    await act();
    cleanup();
  });
  // The types of Testing Library take no generic props.
  const result = render(component as Component<Record<string, unknown>>, { props: props as Record<string, unknown> });
  await act();
  return result;
}

/** A snippet that shows `text`. */
export const label = (text: string) => createRawSnippet(() => ({ render: () => `<span>${text}</span>` }));
