import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import styles from "./layout.module.css";

const explore = [
  { label: "Treatments", href: "/#treatments" },
  { label: "About", href: "/#about" },
  { label: "Visit", href: "/#visit" },
  { label: "Contact", href: "/#contact" },
  { label: "Book", href: "/#book" },
  { label: "Privacy Policy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div>
            <Logo inverted href="/#top" className={styles.footerLogo} />
            <p className={styles.footerText}>
              Crafted aesthetic care in Englewood, CO. Directed by {siteConfig.director}.
            </p>
          </div>

          <div>
            <p className={styles.footerHeading}>Contact</p>
            <a href={siteConfig.phoneHref} className={styles.footerLink}>
              {siteConfig.phone}
            </a>
            <a href={siteConfig.smsHref} className={styles.footerLink}>
              Text {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className={styles.footerLink}>
              {siteConfig.email}
            </a>
            <a href={siteConfig.address.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
              {siteConfig.address.full}
            </a>
          </div>

          <div>
            <p className={styles.footerHeading}>Hours</p>
            {siteConfig.hours.map((h) => (
              <p key={h.days} className={styles.footerText}>
                {h.days}: {h.time}
              </p>
            ))}
          </div>

          <div>
            <p className={styles.footerHeading}>Explore</p>
            {explore.map((link) => (
              <a key={link.href} href={link.href} className={styles.footerLink}>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} Artful Aesthetic Medicine. All Rights Reserved.</span>
          <a href="https://agnesigroup.com" target="_blank" rel="noopener noreferrer" className={styles.footerCredit}>
            Website by Agnesi Group
          </a>
        </div>
      </div>
    </footer>
  );
}
