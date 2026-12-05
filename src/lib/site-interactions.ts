export const OPEN_COMMAND_PALETTE = "open-command-palette";

export function openCommandPalette() {
  window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE));
}

let scrollLocks = 0;
let previousOverflow = "";

export function lockBodyScroll() {
  if (scrollLocks === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  scrollLocks += 1;

  return () => {
    scrollLocks -= 1;
    if (scrollLocks === 0) document.body.style.overflow = previousOverflow;
  };
}

export function trapTab(event: KeyboardEvent, focusable: HTMLElement[]) {
  if (event.key !== "Tab" || focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;

  if (!focusable.some((element) => element === active) ||
      (event.shiftKey ? active === first : active === last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

export const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex="0"]';
