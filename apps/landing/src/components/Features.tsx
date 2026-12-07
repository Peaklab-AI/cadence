import { CalendarCheck, FileText, Timer, Users } from "lucide-react";
import site from "../styles/site.module.css";
import styles from "./Features.module.css";

/**
 * Capabilities, not process. Each point restates a real capability already
 * documented elsewhere in this repo (the hero/history-panel copy, or a Done
 * plan under docs/plans/), not invented marketing claims. Laid out like
 * peaklab.ai's IconGrid: points under a rule, each with an accent-soft
 * icon tile.
 */
const FEATURES = [
  {
    title: "Per-project timers",
    body: "Start a timer against a project. Cadence keeps every hour attached to it.",
    Icon: Timer,
  },
  {
    title: "Weekly billing groups",
    body: "Every week's tracked time rolls into one total you mark billed, so what's invoiced is never a guess.",
    Icon: CalendarCheck,
  },
  {
    title: "Grouped by client",
    body: "History is organized by client, with a running unbilled total per currency across all of their projects.",
    Icon: Users,
  },
  {
    title: "PDF reports, any range",
    body: "Generate an itemized report for a date range, filterable by client or project.",
    Icon: FileText,
  },
];

export function Features() {
  return (
    <section id="features" className={`${site.band} ${site.ruled}`}>
      <div className={site.column}>
        <div className={site.intro}>
          <h2 className={site.sectionTitle}>Features</h2>
          <p className={site.sectionBody}>What Cadence actually does.</p>
        </div>
        <ul className={styles.grid}>
          {FEATURES.map(({ title, body, Icon }) => (
            <li key={title} className={styles.item}>
              <span className={site.iconTile} aria-hidden="true">
                <Icon size={20} strokeWidth={1.75} />
              </span>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.body}>{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
