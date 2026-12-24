// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import EmptyState from './EmptyState.svelte';
import { label, renderComponent } from './test/dom.ts';

describe('EmptyState', () => {
  it('says that there is nothing, and what will be here', async () => {
    const { getByRole } = await renderComponent(EmptyState, {
      icon: 'search',
      title: 'No match',
      children: label('Try a shorter word.'),
      actions: label('Clear'),
    });

    expect(getByRole('status').textContent).toContain('No match');
    expect(getByRole('status').textContent).toContain('Try a shorter word.');
    expect(getByRole('status').textContent).toContain('Clear');
  });

  it('needs only a title', async () => {
    const { getByRole } = await renderComponent(EmptyState, { icon: 'search', title: 'No match' });

    expect(getByRole('status').textContent.trim()).toBe('No match');
  });
});
