import { Logo } from "@peaklab/ui";
import site from "../styles/site.module.css";
import styles from "./Footer.module.css";
import { CadenceMark, DiscordIcon } from "./icons";

/**
 * A surface band under a hairline, as peaklab.ai's footer: Cadence and a
 * line about it on the leading edge, Discord and the peakLab credit on the
 * trailing one, then the legal line under a rule. The credit uses
 * @peaklab/ui's own `Logo`, so it always tracks the current peakLab
 * lockup.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${site.column} ${styles.main}`}>
        <div className={styles.about}>
          <span className={styles.name}>
            <CadenceMark size={22} />
            Cadence
          </span>
          <p className={styles.line}>
            Cadence keeps everything in one file on your Mac, with no account, no server, nothing tracked but your
            own hours.
          </p>
        </div>

        <div className={styles.side}>
          <a className={site.textLink} href="https://discord.gg/K8SAABhaQ" target="_blank" rel="noopener">
            <DiscordIcon size={16} />
            Chat with us on Discord
          </a>
          <span className={styles.credit}>
            <span className={styles.creditLabel}>Developed by</span>
            <a className={styles.peaklabLink} href="https://peaklab.ai" target="_blank" rel="noopener">
              <Logo variant="lockup-light" height={24} />
            </a>
          </span>
        </div>
      </div>

      <div className={`${site.column} ${styles.legal}`}>
        <p className={styles.legalText}>© 2026 PEAKLAB LIMITED. All rights reserved.</p>
      </div>
    </footer>
  );
}
