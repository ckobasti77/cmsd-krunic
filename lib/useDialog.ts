"use client";
import { useEffect, useRef } from "react";

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

let locks = 0; // refcount so sheet+drawer handover never fights over html{overflow}

/** Real dialog pattern for an always-mounted panel: focus first control on open,
 *  Tab/Shift+Tab trap, Escape closes, scroll lock, focus restored to the opener. */
export function useDialog(ref: React.RefObject<HTMLElement | null>, open: boolean, onClose: () => void) {
  const cb = useRef(onClose);
  useEffect(() => { cb.current = onClose; });

  useEffect(() => {
    const el = ref.current;
    if (!open || !el) return;

    const prev = document.activeElement as HTMLElement | null;
    if (locks++ === 0) document.documentElement.style.overflow = "hidden";

    const items = () =>
      Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (x) =>
          !x.closest("[inert]") &&
          (x.checkVisibility
            ? x.checkVisibility({ visibilityProperty: true })
            : x.getClientRects().length > 0 || x === document.activeElement),
      );
    const first = items()[0];
    if (first) first.focus();
    else { if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1"); el.focus(); }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); cb.current(); return; }
      if (e.key !== "Tab") return;
      const list = items();
      if (!list.length) { e.preventDefault(); el.focus(); return; }
      // Manual ring rotation: never trust the browser's native order (it skips
      // hit-test-covered controls and would leak focus to BODY at document end).
      e.preventDefault();
      const i = list.indexOf(document.activeElement as HTMLElement);
      if (i === -1) { (e.shiftKey ? list[list.length - 1] : list[0]).focus(); return; }
      list[(i + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
    };
    document.addEventListener("keydown", onKey, true);

    return () => {
      document.removeEventListener("keydown", onKey, true);
      if (--locks <= 0) { locks = 0; document.documentElement.style.overflow = ""; }
      if (prev && prev.isConnected && !prev.closest("[inert]")) prev.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- onClose is kept fresh via cb ref on purpose
  }, [open, ref]);
}
