/**
 * Single source of truth for the one-page layout: the nav renders these in
 * order, and the scroll-spy watches the matching section ids.
 */
export const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "what-we-do", label: "What We Do" },
  { id: "work", label: "Work" },
  { id: "why-yuzana", label: "Why YUZANA" },
  { id: "perspectives", label: "Perspectives" },
  { id: "founder", label: "Founder" },
  { id: "engage", label: "Engage" },
] as const;
