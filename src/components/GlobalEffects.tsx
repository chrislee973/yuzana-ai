"use client";

import { useEffect } from "react";

/**
 * Anchor scrolling is handled natively by `html { scroll-behavior: smooth }`
 * plus `scroll-margin-top` on the section ids, so no JS is needed for it.
 */
export default function GlobalEffects() {
  useEffect(() => {
    console.log(
      "%cYUZANA.AI",
      "font-size: 24px; font-weight: bold; color: #B8976A;"
    );
    console.log(
      "%cEditorial Security Advisory",
      "font-size: 14px; color: #0D0D0D;"
    );
    console.log(
      "%cSecurity that holds under real pressure.",
      "font-size: 12px; color: #5A5854;"
    );
  }, []);

  return null;
}
