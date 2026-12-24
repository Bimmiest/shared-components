// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import Meter from './Meter.svelte';
import { renderComponent } from './test/dom.ts';

describe('Meter', () => {
  it.each([
    { name: 'a part of the limit', value: 3, max: 12, now: '3', width: '25%' },
    { name: 'a value over the limit', value: 15, max: 12, now: '12', width: '100%' },
    { name: 'a limit of zero', value: 0, max: 0, now: '0', width: '0%' },
  ])('shows $name', async ({ value, max, now, width }) => {
    const { getByRole } = await renderComponent(Meter, { label: 'Requests', value, max, text: 'some' });
    const meter = getByRole('meter', { name: 'Requests' });

    expect(meter.getAttribute('aria-valuenow')).toBe(now);
    expect(meter.getAttribute('aria-valuetext')).toBe('some');
    expect(meter.querySelector('rect')?.getAttribute('width')).toBe(width);
  });
});
