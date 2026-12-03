"use client";

/**
 * Pen Tool cursor is now rendered natively by the OS hardware cursor plane via CSS
 * (`cursor: url("data:image/svg+xml,...") 3 3`) in `src/app/globals.css`.
 * This delivers true 0ms latency at native display refresh rates (60/120/240Hz)
 * with zero JavaScript pointermove listeners or DOM repaints.
 */
export function Cursor() {
  return null;
}
