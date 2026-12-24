// @vitest-environment jsdom
import { fireEvent } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { renderComponent } from './test/dom.ts';
import Tabs from './Tabs.svelte';

const OPTIONS = [
  { value: 'one', label: 'One' },
  { value: 'two', label: 'Two' },
  { value: 'three', label: 'Three', disabled: true },
];

/** The view of a tab: a paragraph with its value. */
const panel = createRawSnippet((value: () => string) => ({ render: () => `<p>The view ${value()}</p>` }));

describe('Tabs', () => {
  it('is a tab list with its label, which shows the view of the selected tab only', async () => {
    const { getByRole, getByText, queryByText } = await renderComponent(Tabs, {
      label: 'The form',
      value: 'two',
      options: OPTIONS,
      onchange: vi.fn(),
      panel,
    });

    expect(getByRole('tablist', { name: 'The form' })).toBeDefined();
    expect(getByRole('tab', { name: 'Two' }).getAttribute('aria-selected')).toBe('true');
    expect(getByRole('tab', { name: 'One' }).getAttribute('aria-selected')).toBe('false');
    expect(getByRole('tabpanel').textContent).toContain('The view two');
    expect(getByText('The view two')).toBeDefined();
    expect(queryByText('The view one')).toBeNull();
  });

  it('gives each tab that the person selects with the pointer or the arrow keys, and not a disabled tab', async () => {
    const onchange = vi.fn();
    const { getByRole } = await renderComponent(Tabs, {
      label: 'The form',
      value: 'one',
      options: OPTIONS,
      onchange,
      panel,
    });

    await fireEvent.click(getByRole('tab', { name: 'Two' }));
    const two = getByRole('tab', { name: 'Two' });
    two.focus();
    await fireEvent.keyDown(two, { key: 'ArrowLeft' });
    await fireEvent.click(getByRole('tab', { name: 'Three' }));

    expect(onchange.mock.calls).toEqual([['two'], ['one']]);
    expect(getByRole('tab', { name: 'Three' }).hasAttribute('disabled')).toBe(true);
  });
});
