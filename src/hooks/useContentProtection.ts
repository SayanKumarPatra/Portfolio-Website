import { useEffect } from 'react';

const ALLOWED_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [contenteditable=""], [data-allow-copy="true"], .allow-copy';

const BLOCKED_CTRL_KEYS = new Set(['c', 'x', 'a', 's', 'u', 'p']);

function isEditableOrAllowed(target: EventTarget | null): boolean {
  if (!(target instanceof Node)) return false;
  const element = target instanceof Element ? target : target.parentElement;
  if (!element) return false;
  return Boolean(element.closest(ALLOWED_SELECTOR));
}

function isProtectedAsset(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest('img, svg, picture, video, [data-protect-asset="true"]'));
}

export function useContentProtection(): void {
  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      if (isEditableOrAllowed(event.target)) return;
      event.preventDefault();
    };

    const handleSelectStart = (event: Event) => {
      if (isEditableOrAllowed(event.target)) return;
      event.preventDefault();
    };

    const handleClipboard = (event: ClipboardEvent) => {
      if (isEditableOrAllowed(event.target)) return;
      event.preventDefault();
    };

    const handleDragStart = (event: DragEvent) => {
      if (isEditableOrAllowed(event.target)) return;
      if (
        isProtectedAsset(event.target) ||
        (event.target instanceof Element && Boolean(event.target.closest('a')))
      ) {
        event.preventDefault();
        return;
      }
      event.preventDefault();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isEditableOrAllowed(event.target)) return;
      const key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && BLOCKED_CTRL_KEYS.has(key)) {
        event.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu, true);
    document.addEventListener('selectstart', handleSelectStart, true);
    document.addEventListener('copy', handleClipboard, true);
    document.addEventListener('cut', handleClipboard, true);
    document.addEventListener('paste', handleClipboard, true);
    document.addEventListener('dragstart', handleDragStart, true);
    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, true);
      document.removeEventListener('selectstart', handleSelectStart, true);
      document.removeEventListener('copy', handleClipboard, true);
      document.removeEventListener('cut', handleClipboard, true);
      document.removeEventListener('paste', handleClipboard, true);
      document.removeEventListener('dragstart', handleDragStart, true);
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, []);
}
