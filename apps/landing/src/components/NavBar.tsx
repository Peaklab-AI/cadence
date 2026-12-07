import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@peaklab/ui";
import { useAppNavigate } from "../lib/nav";
import { CadenceMark, GithubIcon } from "./icons";
import styles from "./NavBar.module.css";

const GITHUB_URL = "https://github.com/Peaklab-AI/cadence";

const SPIN_MAX_DEG_PER_MS = 360 / 700;
const SPIN_RAMP_MS = 220;

/**
 * Drives the logo mark's rotation via rAF instead of a CSS animation so hover
 * enter/leave ramps velocity up or down (SPIN_RAMP_MS) rather than snapping
 * the spin fully on/off.
 */
function useSpinOnHover(markRef: React.RefObject<HTMLElement | null>) {
  const angle = useRef(0);
  const velocity = useRef(0);
  const targetVelocity = useRef(0);
  const lastFrame = useRef(0);
  const rafId = useRef<number | undefined>(undefined);

  const tick = (time: number) => {
    const dt = lastFrame.current ? time - lastFrame.current : 0;
    lastFrame.current = time;

    const smoothing = 1 - Math.exp(-dt / SPIN_RAMP_MS);
    velocity.current += (targetVelocity.current - velocity.current) * smoothing;
    angle.current = (angle.current + velocity.current * dt) % 360;

    const mark = markRef.current;
    if (mark) mark.style.transform = `rotate(${angle.current}deg)`;

    if (targetVelocity.current !== 0 || Math.abs(velocity.current) > 0.001) {
      rafId.current = requestAnimationFrame(tick);
    } else {
      velocity.current = 0;
      rafId.current = undefined;
    }
  };

  const ensureLoop = () => {
    if (rafId.current === undefined) {
      lastFrame.current = 0;
      rafId.current = requestAnimationFrame(tick);
    }
  };

  useEffect(() => {
    return () => {
      if (rafId.current !== undefined) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return {
    onMouseEnter: () => {
      targetVelocity.current = SPIN_MAX_DEG_PER_MS;
      ensureLoop();
    },
    onMouseLeave: () => {
      targetVelocity.current = 0;
      ensureLoop();
    },
  };
}

/**
 * The header, as on peaklab.ai: a sticky paper bar under a hairline, in
 * normal flow. The Cadence mark (spins on hover) and name on the left with
 * the page links beside it, then GitHub (secondary) and Install (primary,
 * ink) on the right. In-page anchors go through `useAppNavigate` so they work
 * from any route (navigate home first, then scroll, if not already on "/").
 * Below 640px the text links fold away; the two buttons stay.
 */
export function NavBar() {
  const markRef = useRef<HTMLSpanElement>(null);
  const spinHandlers = useSpinOnHover(markRef);
  const goTo = useAppNavigate();
  const location = useLocation();
  const onArticles = location.pathname.startsWith("/articles");

  const link = (label: string, path: string, current = false) => (
    <a
      href={path}
      className={styles.link}
      aria-current={current ? "page" : undefined}
      onClick={(event) => {
        event.preventDefault();
        goTo(path);
      }}
    >
      {label}
    </a>
  );

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <a
          href="/"
          className={styles.logo}
          onClick={(event) => {
            event.preventDefault();
            goTo("/");
          }}
          onMouseEnter={spinHandlers.onMouseEnter}
          onMouseLeave={spinHandlers.onMouseLeave}
        >
          <span className={styles.mark} ref={markRef}>
            <CadenceMark size={28} />
          </span>
          Cadence
        </a>

        <nav className={styles.links} aria-label="Main">
          {link("Features", "/#features")}
          {link("FAQ", "/#faq")}
          {link("Articles", "/articles", onArticles)}
        </nav>

        <div className={styles.actions}>
          <Button variant="secondary" size="sm" href={GITHUB_URL} target="_blank" rel="noopener">
            <GithubIcon size={16} />
            GitHub
          </Button>
          <Button variant="primary" size="sm" onClick={() => goTo("/#install")}>
            Install
          </Button>
        </div>
      </div>
    </header>
  );
}
