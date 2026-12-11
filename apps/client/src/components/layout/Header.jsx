"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { TREATMENT_TABS, resolveTreatmentHash } from "@/content/treatmentTabs";
import { openTreatmentHash } from "@/lib/treatmentHash";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import styles from "./layout.module.css";

const pageLinks = [
  { label: "About", hash: "#about" },
  { label: "Visit", hash: "#visit" },
  { label: "Contact", hash: "#contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const menuRef = useRef(null);

  function hrefFor(hash) {
    return pathname === "/" ? hash : `/${hash}`;
  }

  function closeMobile() {
    setMobileOpen(false);
  }

  function onTreatmentLink(event) {
    setTreatmentsOpen(false);
    closeMobile();
    if (pathname !== "/") return;
    const href = event.currentTarget.getAttribute("href") || "";
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;
    const id = href.slice(hashIndex + 1);
    if (!resolveTreatmentHash(id)) return;
    event.preventDefault();
    openTreatmentHash(id);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setTreatmentsOpen(false);
      }
    }

    function handleKey(event) {
      if (event.key === "Escape") {
        setTreatmentsOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Logo href={hrefFor("#top")} />

          <nav className={styles.nav} aria-label="Main navigation">
            <div
              ref={menuRef}
              className={`${styles.megaWrap} ${treatmentsOpen ? styles.megaWrapOpen : ""}`}
              onMouseEnter={() => setTreatmentsOpen(true)}
              onMouseLeave={() => setTreatmentsOpen(false)}
            >
              <button
                type="button"
                className={`${styles.megaTrigger} ${treatmentsOpen ? styles.megaTriggerOpen : ""}`}
                aria-expanded={treatmentsOpen}
                aria-haspopup="true"
                aria-controls="treatments-menu"
                onClick={() => setTreatmentsOpen((open) => !open)}
              >
                Treatments
                <span className={styles.megaChevron} aria-hidden="true">
                  ▾
                </span>
              </button>

              <div id="treatments-menu" className={styles.treatmentsPanel} hidden={!treatmentsOpen}>
                <a href={hrefFor("#treatments")} className={styles.treatmentsMenuAll} onClick={onTreatmentLink}>
                  All treatments
                </a>
                <ul className={styles.treatmentsMenuList}>
                  {TREATMENT_TABS.map((tab) => (
                    <li key={tab.id}>
                      <a
                        href={hrefFor(`#${tab.id}`)}
                        className={styles.treatmentsMenuLink}
                        onClick={onTreatmentLink}
                      >
                        {tab.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {pageLinks.map((link) => (
              <a key={link.hash} href={hrefFor(link.hash)} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.headerActions}>
            <Button href={siteConfig.smsHref} variant="outline" className={styles.headerQuestionsBtn}>
              Questions
            </Button>
            <Button href={siteConfig.bookingUrl} variant="primary" className={styles.headerBookBtn}>
              Book
            </Button>
            <button
              type="button"
              className={styles.menuBtn}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`${styles.mobileNav} ${mobileOpen ? styles.mobileNavOpen : ""}`}
        aria-hidden={!mobileOpen}
        inert={mobileOpen ? undefined : true}
      >
        <div className={styles.mobileNavHeader}>
          <Logo href={hrefFor("#top")} onClick={closeMobile} />
          <button type="button" className={styles.mobileNavClose} aria-label="Close menu" onClick={closeMobile}>
            ✕
          </button>
        </div>

        <div className={styles.mobileCtaRow}>
          <Button href={siteConfig.bookingUrl} variant="primary" className={styles.mobileBookBtnTop} onClick={closeMobile}>
            Book Appointment
          </Button>
          <Button href={siteConfig.smsHref} variant="outline" className={styles.mobileQuestionsBtn} onClick={closeMobile}>
            Questions
          </Button>
        </div>

        <p className={styles.mobileNavSectionTitle}>Treatments</p>
        <a href={hrefFor("#treatments")} className={styles.mobilePrimaryLink} onClick={onTreatmentLink}>
          All treatments
        </a>
        {TREATMENT_TABS.map((tab) => (
          <a
            key={tab.id}
            href={hrefFor(`#${tab.id}`)}
            className={styles.mobileNavLink}
            onClick={onTreatmentLink}
          >
            {tab.label}
          </a>
        ))}

        <div className={styles.mobilePrimaryLinks}>
          {pageLinks.map((link) => (
            <a key={link.hash} href={hrefFor(link.hash)} className={styles.mobilePrimaryLink} onClick={closeMobile}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
