import { GithubIcon } from "./icons";
import { InstallCommand } from "./InstallCommand";
import { Mockup } from "./Mockup";
import site from "../styles/site.module.css";
import styles from "./Hero.module.css";

/**
 * The inverted hero of peaklab.ai (SiteHero's split form, in the agency
 * repo): ink behind paper words, lit from the logo's teal, under a faint dot
 * grid. The words sit on the left and the app itself, framed, on the right.
 */
export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`${site.column} ${styles.heroColumn}`}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>A simple, free and open source time tracker.</h1>

          <p className={styles.heroBody}>
            Track time against a project. Every week, Cadence groups it into a total you can check off once
            you&rsquo;ve sent the invoice, so what&rsquo;s billed and what isn&rsquo;t is never a guess.
          </p>

          <div className={styles.install}>
            <InstallCommand tone="dark" />
            <p className={styles.note}>Paste into Terminal. Installs to /Applications and launches Cadence.</p>
          </div>

          <a
            className={styles.githubLink}
            href="https://github.com/Peaklab-AI/cadence"
            target="_blank"
            rel="noopener"
          >
            <GithubIcon size={16} />
            Cadence is open source. View it on GitHub
          </a>
        </div>

        <div className={styles.heroStage}>
          <Mockup />
        </div>
      </div>
    </section>
  );
}
