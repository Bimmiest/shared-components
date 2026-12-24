// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import Badge from './Badge.svelte';
import { label, renderComponent } from './test/dom.ts';

describe('Badge', () => {
  it('gives its state in text, and hides its icon from a screen reader', async () => {
    const { container, getByText } = await renderComponent(Badge, {
      tone: 'mark',
      icon: 'flag',
      children: label('Needs you'),
    });

    expect(getByText('Needs you')).toBeDefined();
    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('has no icon when it gets none', async () => {
    const { container } = await renderComponent(Badge, { children: label('Quiet') });

    expect(container.querySelector('svg')).toBeNull();
  });

  it.each([undefined, 'flag' as const])('has its label as its only text, with the icon %s', async (icon) => {
    const { container } = await renderComponent(Badge, { ...(icon && { icon }), children: label('Quiet') });

    expect(container.querySelector('.badge')?.textContent).toBe('Quiet');
  });
});
