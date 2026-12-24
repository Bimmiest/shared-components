// @vitest-environment jsdom
import { fireEvent } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import SegmentedControl from './SegmentedControl.svelte';
import { renderComponent } from './test/dom.ts';

const OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'year', label: 'Year', disabled: true },
];

describe('SegmentedControl', () => {
  it('is a group of radio buttons with its label, and gives the value that the person chooses', async () => {
    const onchange = vi.fn();
    const { getByRole } = await renderComponent(SegmentedControl, {
      label: 'Period',
      value: 'day',
      options: OPTIONS,
      onchange,
    });

    expect(getByRole('radiogroup', { name: 'Period' })).toBeDefined();
    expect((getByRole('radio', { name: 'Day' }) as HTMLInputElement).checked).toBe(true);
    expect((getByRole('radio', { name: 'Year' }) as HTMLInputElement).disabled).toBe(true);

    await fireEvent.click(getByRole('radio', { name: 'Week' }));

    expect(onchange.mock.calls).toEqual([['week']]);
  });

  it('gives its name and its value to a form, with no script of the owner', async () => {
    const { container } = await renderComponent(SegmentedControl, {
      label: 'Period',
      name: 'period',
      value: 'day',
      options: OPTIONS,
    });
    const form = document.createElement('form');
    form.append(...container.children);

    await fireEvent.click(form.querySelector('[value=week]')!);

    expect([...new FormData(form)]).toEqual([['period', 'week']]);
  });
});
