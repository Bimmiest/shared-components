// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import Panel from './Panel.svelte';
import { label, renderComponent } from './test/dom.ts';

describe('Panel', () => {
  it.each([1, 2, 3] as const)('has a heading of level %d', async (level) => {
    const { getByRole } = await renderComponent(Panel, { title: 'Steps', level, children: label('The body') });

    expect(getByRole('heading', { name: 'Steps', level })).toBeDefined();
  });

  it('has a heading of level 2 by default, and its actions', async () => {
    const { getByRole, getByText } = await renderComponent(Panel, {
      title: 'Steps',
      actions: label('Show all'),
      children: label('The body'),
    });

    expect(getByRole('heading', { level: 2 })).toBeDefined();
    expect(getByText('Show all')).toBeDefined();
  });

  it('has no heading with no title', async () => {
    const { getByText, queryByRole } = await renderComponent(Panel, { children: label('The body') });

    expect(getByText('The body')).toBeDefined();
    expect(queryByRole('heading')).toBeNull();
  });
});
