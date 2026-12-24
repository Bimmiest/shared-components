// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { label, renderComponent } from './test/dom.ts';
import Button from './Button.svelte';

describe('Button', () => {
  it('is a button that does not send a form, with its label as its name', async () => {
    const { getByRole } = await renderComponent(Button, { children: label('Show') });

    expect(getByRole('button', { name: 'Show' }).getAttribute('type')).toBe('button');
  });

  it('sends its form when it is a submit button, with its name and its value', async () => {
    const { getByRole } = await renderComponent(Button, {
      children: label('Dark'),
      type: 'submit',
      name: 'theme',
      value: 'dark',
    });
    const button = getByRole('button', { name: 'Dark' });

    expect([button.getAttribute('type'), button.getAttribute('name'), button.getAttribute('value')]).toEqual([
      'submit',
      'theme',
      'dark',
    ]);
  });

  it('says that it is disabled', async () => {
    const { getByRole } = await renderComponent(Button, { children: label('Show'), disabled: true });

    expect((getByRole('button', { name: 'Show' }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('is a link when it goes somewhere', async () => {
    const { getByRole, queryByRole } = await renderComponent(Button, {
      children: label('Open the feed'),
      href: '/feed',
    });

    expect(getByRole('link', { name: 'Open the feed' }).getAttribute('href')).toBe('/feed');
    expect(queryByRole('button')).toBeNull();
  });

  it('shows no text on a link with an icon only, and keeps its name', async () => {
    const { getByRole } = await renderComponent(Button, {
      children: label('Edit the limit'),
      href: '/settings',
      icon: 'edit',
      iconOnly: true,
    });
    const link = getByRole('link', { name: 'Edit the limit' });

    expect(link.classList.contains('icon-only')).toBe(true);
    expect(link.querySelector('span')?.classList.contains('sr-only')).toBe(true);
  });
});
