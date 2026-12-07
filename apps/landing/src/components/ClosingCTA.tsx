import site from "../styles/site.module.css";
import styles from "./ClosingCTA.module.css";
import { GithubIcon } from "./icons";
import { InstallCommand } from "./InstallCommand";

/**
 * The page's last word, as peaklab.ai's ClosingCTA: a banner under a
 * hairline, the words at the leading edge and the action (the install
 * command) at the trailing edge, on paper over a wash of the teal tint
 * rising from the trailing bottom corner.
 */
export function ClosingCTA() {
  return (
    <section id="install" className={`${site.band} ${styles.closing}`}>
      <div className={`${site.column} ${styles.column}`}>
        <div className={styles.words}>
          <h2 className={styles.title}>Install Cadence</h2>
          <p className={`${site.sectionBody} ${styles.body}`}>
            Paste into Terminal. Installs to /Applications and launches Cadence.
          </p>
        </div>
        <div className={styles.side}>
          <InstallCommand />
          <a className={site.textLink} href="https://github.com/Peaklab-AI/cadence" target="_blank" rel="noopener">
            <GithubIcon size={16} />
            Cadence is open source. View it on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
