"use client";

import { LayoutGroup, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";

const chapters = [
  { id: "market-example", label: "Markets" },
  { id: "buyer-story", label: "Buyers" },
  { id: "research-story", label: "Research" },
  { id: "report-story", label: "Reports" },
];

export function StoryNav() {
  const nav = useRef<HTMLElement>(null);
  const progress = useMotionValue(0);
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(chapters[0].id);

  useMotionValueEvent(scrollY, "change", () => {
    const readingLine = Math.min(220, window.innerHeight * 0.32);
    const current = chapters.findLast(({ id }) =>
      (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= readingLine);
    setActive(current?.id ?? chapters[0].id);
    const bounds = nav.current?.parentElement?.getBoundingClientRect();
    if (bounds) progress.set(Math.min(1, Math.max(0, -bounds.top / Math.max(1, bounds.height - window.innerHeight))));
  });

  return (
    <nav ref={nav} className="story-nav" aria-label="Product walkthrough">
      <div className="landing-width story-nav-inner">
        <p>Cotton towels <span>HS 6302.60</span></p>
        <LayoutGroup>
          <ol>
            {chapters.map(({ id, label }, index) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  onClick={() => setActive(id)}
                >
                  <span aria-hidden="true">{index + 1}.</span> {label}
                  {active === id && (
                    <motion.span
                      className="story-nav-indicator"
                      layoutId={reducedMotion ? undefined : "story-active"}
                      transition={{ type: "spring", stiffness: 370, damping: 34 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ol>
        </LayoutGroup>
      </div>
      <motion.span className="story-progress" style={{ scaleX: progress }} aria-hidden="true" />
    </nav>
  );
}
