// @vitest-environment jsdom
import { fireEvent, waitFor } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { label, renderComponent } from './test/dom.ts';
import Modal from './Modal.svelte';

describe('Modal', () => {
  it('is a dialog with its title and its content, and takes the focus', async () => {
    const { getByRole } = await renderComponent(Modal, { title: 'Edit', onclose: vi.fn(), children: label('Inside') });
    const dialog = getByRole('dialog', { name: 'Edit' });

    expect(dialog.textContent).toContain('Inside');
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });
  });

  it('gives the focus to its field, and not to the close button', async () => {
    const children = createRawSnippet(() => ({ render: () => '<input aria-label="Days" />' }));
    const { getByRole } = await renderComponent(Modal, { title: 'Edit', onclose: vi.fn(), children });

    await waitFor(() => {
      expect(document.activeElement).toBe(getByRole('textbox', { name: 'Days' }));
    });
  });

  it('asks its owner to close it, for the button and for Escape', async () => {
    const onclose = vi.fn();
    const { getByRole } = await renderComponent(Modal, { title: 'Edit', onclose, children: label('Inside') });

    await fireEvent.click(getByRole('button', { name: 'Close' }));
    await fireEvent.keyDown(getByRole('dialog'), { key: 'Escape' });

    expect(onclose).toHaveBeenCalledTimes(2);
  });
});
