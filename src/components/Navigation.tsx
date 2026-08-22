"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SECTIONS } from "@/lib/sections";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const navLinksRef = useRef<HTMLUListElement | null>(null);

  // One rAF-throttled scroll listener drives both the shadow and the
  // scroll-spy. Reading layout on every raw scroll event forces a style
  // recalc per frame and makes long-page scrolling janky.
  useEffect(() => {
    const elements = SECTIONS.map((section) =>
      document.getElementById(section.id)
    );

    let navHeight = 76;
    const readNavHeight = () => {
      const parsed = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--nav-height"
        ),
        10
      );
      navHeight = Number.isNaN(parsed) ? 76 : parsed;
    };

    let ticking = false;

    const measure = () => {
      ticking = false;
      const scrollY = window.scrollY;

      setIsScrolled(scrollY > 50);

      // Bottom of the page always resolves to the last section, so short
      // trailing sections still light up.
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        setActiveId(SECTIONS[SECTIONS.length - 1].id);
        return;
      }

      const threshold = navHeight + 24;
      let current: string = SECTIONS[0].id;

      for (let i = 0; i < elements.length; i += 1) {
        const element = elements[i];
        if (element && element.getBoundingClientRect().top <= threshold) {
          current = SECTIONS[i].id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(measure);
    };

    const onResize = () => {
      readNavHeight();
      onScroll();
    };

    readNavHeight();
    measure();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        navLinksRef.current?.contains(target) ||
        menuToggleRef.current?.contains(target)
      ) {
        return;
      }
      setIsMenuOpen(false);
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMenuOpen]);

  const scrollToTop = () => {
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className={isScrolled ? "scrolled" : ""}>
      <div className="nav-container">
        <button
          type="button"
          className="logo"
          onClick={scrollToTop}
          aria-label="YUZANA — back to top"
        >
          <Image
            src="/yuzanalogo(blacktext).svg"
            alt="YUZANA"
            width={200}
            height={86}
            priority
            className="nav-logo-image"
          />
        </button>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
          ref={menuToggleRef}
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>
        <ul
          className={`nav-links${isMenuOpen ? " active" : ""}`}
          ref={navLinksRef}
        >
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={activeId === section.id ? "active" : undefined}
                aria-current={activeId === section.id ? "true" : undefined}
                onClick={() => setIsMenuOpen(false)}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
