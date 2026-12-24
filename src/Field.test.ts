// @vitest-environment jsdom
import { fireEvent } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import { renderComponent } from './test/dom.ts';
import Field from './Field.svelte';
import SecretField from './SecretField.svelte';

describe('Field', () => {
  it('has its label as its name, and gives each other prop to the input', async () => {
    const { getByRole } = await renderComponent(Field, { label: 'Days', name: 'days', value: '30', required: true });
    const input = getByRole('textbox', { name: 'Days' }) as HTMLInputElement;

    expect([input.name, input.value, input.required]).toEqual(['days', '30', true]);
    expect(input.hasAttribute('aria-describedby')).toBe(false);
    expect(input.hasAttribute('aria-invalid')).toBe(false);
  });

  it('says its hint and its error with the field', async () => {
    const { getByRole } = await renderComponent(Field, {
      label: 'Days',
      name: 'days',
      hint: 'From 1 to 30',
      error: 'Give a number from 1 to 30.',
    });
    const input = getByRole('textbox', { name: 'Days' });
    const about = (input.getAttribute('aria-describedby') ?? '').split(' ');

    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(about.map((id) => document.getElementById(id)?.textContent)).toEqual([
      'From 1 to 30',
      'Give a number from 1 to 30.',
    ]);
    expect(getByRole('alert').textContent).toBe('Give a number from 1 to 30.');
  });
});

describe('SecretField', () => {
  it('hides the text, and shows it while the person asks for it', async () => {
    const { getByLabelText, getByRole } = await renderComponent(SecretField, { label: 'New key', name: 'value' });
    const input = getByLabelText('New key') as HTMLInputElement;
    await fireEvent.input(input, { target: { value: 'invented' } });

    expect(input.type).toBe('password');
    await fireEvent.click(getByRole('button', { name: 'Show the text' }));
    expect([input.type, input.value]).toEqual(['text', 'invented']);
    await fireEvent.click(getByRole('button', { name: 'Hide the text' }));
    expect(input.type).toBe('password');
  });
});
