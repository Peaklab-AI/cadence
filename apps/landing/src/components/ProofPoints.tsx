import { BadgeCheck, FileText, Laptop, ShieldCheck } from "lucide-react";
import site from "../styles/site.module.css";
import styles from "./ProofPoints.module.css";

/**
 * The paper band under the hero, as on peaklab.ai: four points in one row,
 * each with a line icon on an accent-soft tile beside a short title, parted
 * by vertical hairlines. Every point restates a fact already stated
 * elsewhere in this repo — none of this is new marketing copy:
 * - "Free & open source": index.html's JSON-LD `offers.price: "0"` plus the
 *   hero's existing GitHub link/copy.
 * - "Native macOS app": index.html's existing OG/meta description.
 * - "No account, no server" / "Everything in one file": today's Footer copy.
 */
const POINTS = [
  { title: "Free & open source", body: "No purchase, no license key. The full source is on GitHub.", Icon: BadgeCheck },
  { title: "Native macOS app", body: "Built for macOS 13+, not a wrapped web app.", Icon: Laptop },
  { title: "No account, no server", body: "Nothing about your work leaves your Mac.", Icon: ShieldCheck },
  { title: "Everything in one file", body: "Your projects and hours live in a single file you control.", Icon: FileText },
];

export function ProofPoints() {
  return (
    <section className={styles.section}>
      <ul className={styles.grid}>
        {POINTS.map(({ title, body, Icon }) => (
          <li key={title} className={styles.point}>
            <div className={styles.head}>
              <span className={site.iconTile} aria-hidden="true">
                <Icon size={20} strokeWidth={1.75} />
              </span>
              <h2 className={styles.title}>{title}</h2>
            </div>
            <p className={styles.body}>{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
