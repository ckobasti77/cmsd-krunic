"use client";
import type { KeyboardEvent } from "react";

// WAI-ARIA tabs keyboard model: Left/Right move focus+selection (wrapping), Home/End jump.
export function tabKeys(count: number, active: number, select: (i: number) => void) {
  return (e: KeyboardEvent<HTMLDivElement>) => {
    const go: Record<string, number> = { ArrowRight: (active + 1) % count, ArrowLeft: (active + count - 1) % count, Home: 0, End: count - 1 };
    const next = go[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    (e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[next]).focus();
  };
}
