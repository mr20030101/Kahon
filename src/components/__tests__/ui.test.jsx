// @vitest-environment jsdom
import { useRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { AvatarStack, EmptyState, Modal, useDismiss } from '../ui';

afterEach(cleanup);

function ModalHarness() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      {open && (
        <Modal title="Rename" onClose={() => setOpen(false)}>
          <input aria-label="Name" />
        </Modal>
      )}
    </>
  );
}

function MenuHarness({ onClose }) {
  const ref = useRef(null);
  useDismiss(ref, true, onClose);
  return (
    <>
      <div ref={ref}><button>Inside</button></div>
      <button>Outside</button>
    </>
  );
}

describe('Modal', () => {
  it('moves focus into the dialog and gives it back on close', () => {
    render(<ModalHarness />);
    const opener = screen.getByText('Open');
    opener.focus();
    fireEvent.click(opener);
    // The first focusable element is the close button in the header.
    expect(screen.getByRole('dialog').contains(document.activeElement)).toBe(true);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(opener);
  });
});

describe('useDismiss', () => {
  it('closes on Escape and on a mousedown outside, not inside', () => {
    const onClose = vi.fn();
    render(<MenuHarness onClose={onClose} />);
    fireEvent.mouseDown(screen.getByText('Inside'));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.mouseDown(screen.getByText('Outside'));
    expect(onClose).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});

describe('AvatarStack', () => {
  it('shows up to max people and a +N bubble for the rest', () => {
    const people = ['Ana Reyes', 'Ben Cruz', 'Cy Lim', 'Di Tan'].map((full_name, i) => ({ id: String(i), full_name, color: '#333' }));
    const { container } = render(<AvatarStack people={people} max={2} />);
    expect(container.querySelectorAll('.avatar:not(.more)')).toHaveLength(2);
    expect(screen.getByText('+2')).toBeTruthy();
  });
});

describe('EmptyState', () => {
  it('renders the title, text and action', () => {
    render(<EmptyState title="Nothing here" action={<button>Add</button>}>Add one to start.</EmptyState>);
    expect(screen.getByRole('heading', { name: 'Nothing here' })).toBeTruthy();
    expect(screen.getByText('Add one to start.')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Add' })).toBeTruthy();
  });
});
