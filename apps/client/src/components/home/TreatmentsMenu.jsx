"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { getCategoryImage } from "@/config/images";
import { services } from "@/content/services";
import {
  SHORT_DESCRIPTIONS,
  TREATMENT_TABS,
  descriptionExcerpt,
  panelAnchorIds,
  resolveTreatmentHash,
} from "@/content/treatmentTabs";
import { TREATMENT_HASH_EVENT } from "@/lib/treatmentHash";
import { MediaImage } from "@/components/ui";
import ui from "@/components/ui/ui.module.css";
import styles from "./home.module.css";

const serviceBySlug = new Map(services.map((service) => [service.slug, service]));

function priceDetail(service) {
  const items = service.pricing?.items;
  if (!items?.length) return "";
  return items
    .map((item) => {
      const unit = item.unit ? ` ${item.unit}` : "";
      const note = item.note ? ` (${item.note})` : "";
      return `${item.name}: ${item.amount}${unit}${note}.`;
    })
    .join(" ");
}

function TreatmentRow({ service, open, onToggle }) {
  const price = service.pricing?.label || "";
  const detailId = `${service.slug}-detail`;
  const excerpt = descriptionExcerpt(service.description, 3);
  const extra = priceDetail(service);

  return (
    <li id={service.slug} className={styles.row} data-treatment={service.slug}>
      <h3 className={styles.rowTitle}>
        <button
          type="button"
          className={styles.rowButton}
          aria-expanded={open}
          aria-controls={detailId}
          onClick={onToggle}
        >
          <span className={styles.rowLine}>
            <span className={styles.treatmentName}>{service.title}</span>
            <span className={styles.leader} aria-hidden="true" />
            <span className={price ? styles.price : styles.pricePending}>{price || "At consultation"}</span>
            <span className={styles.chevron} aria-hidden="true" />
          </span>
          <span className={styles.blurb}>
            {SHORT_DESCRIPTIONS[service.slug] || descriptionExcerpt(service.description, 1)}
          </span>
        </button>
      </h3>
      <div id={detailId} className={`${styles.detail} ${open ? styles.detailOpen : ""}`} inert={open ? undefined : true}>
        <div className={styles.detailInner}>
          <div className={styles.detailBody}>
            <p>{excerpt}</p>
            {extra ? <p className={styles.priceExtra}>{extra}</p> : null}
            <a
              href={siteConfig.bookingUrl}
              className={styles.bookTreatment}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book {service.title}
            </a>
          </div>
        </div>
      </div>
    </li>
  );
}

export function TreatmentsMenu() {
  const [activeTab, setActiveTab] = useState(TREATMENT_TABS[0].id);
  const [openRows, setOpenRows] = useState({});
  const [scrollId, setScrollId] = useState("");

  useEffect(() => {
    function reveal(raw) {
      const id = String(raw || "").replace(/^#/, "");
      const match = resolveTreatmentHash(id);
      if (!match) return;
      setActiveTab(match.tabId);
      if (match.serviceSlug) {
        setOpenRows((current) =>
          current[match.tabId] === match.serviceSlug
            ? current
            : { ...current, [match.tabId]: match.serviceSlug }
        );
      }
      setScrollId(id);
    }

    function onLocation() {
      reveal(window.location.hash);
    }

    function onCustom(event) {
      reveal(event.detail);
    }

    onLocation();
    window.addEventListener("hashchange", onLocation);
    window.addEventListener("popstate", onLocation);
    window.addEventListener(TREATMENT_HASH_EVENT, onCustom);
    return () => {
      window.removeEventListener("hashchange", onLocation);
      window.removeEventListener("popstate", onLocation);
      window.removeEventListener(TREATMENT_HASH_EVENT, onCustom);
    };
  }, []);

  useLayoutEffect(() => {
    if (!scrollId) return;
    const el = document.getElementById(scrollId);
    if (!el || el.closest("[hidden]")) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    setScrollId("");
  }, [scrollId, activeTab, openRows]);

  useEffect(() => {
    const tab = document.getElementById(`treatment-tab-${activeTab}`);
    const scroller = tab?.parentElement;
    if (!tab || !scroller || scroller.scrollWidth <= scroller.clientWidth + 1) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = tab.offsetLeft - (scroller.clientWidth - tab.offsetWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
  }, [activeTab]);

  function onTabListKeyDown(event) {
    const focusedId =
      event.target?.getAttribute?.("role") === "tab" ? event.target.id.replace("treatment-tab-", "") : activeTab;
    const current = TREATMENT_TABS.findIndex((tab) => tab.id === focusedId);
    if (current < 0) return;
    let next = null;
    if (event.key === "ArrowRight") next = (current + 1) % TREATMENT_TABS.length;
    else if (event.key === "ArrowLeft") next = (current - 1 + TREATMENT_TABS.length) % TREATMENT_TABS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = TREATMENT_TABS.length - 1;
    else return;
    event.preventDefault();
    const tab = TREATMENT_TABS[next];
    setActiveTab(tab.id);
    const button = document.getElementById(`treatment-tab-${tab.id}`);
    button?.focus({ preventScroll: true });
  }

  function toggleRow(tabId, slug) {
    setOpenRows((current) => ({
      ...current,
      [tabId]: current[tabId] === slug ? null : slug,
    }));
  }

  return (
    <div className={styles.menu}>
      <div className={styles.tabBar}>
        <div
          className={styles.tabList}
          role="tablist"
          aria-label="Treatment groups"
          aria-orientation="horizontal"
          onKeyDown={onTabListKeyDown}
        >
          {TREATMENT_TABS.map((tab) => {
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                id={`treatment-tab-${tab.id}`}
                className={`${styles.tab} ${selected ? styles.tabActive : ""}`}
                role="tab"
                aria-selected={selected}
                aria-controls={`treatment-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {TREATMENT_TABS.map((tab) => {
        const selected = tab.id === activeTab;
        const rows = tab.serviceSlugs.map((slug) => serviceBySlug.get(slug)).filter(Boolean);
        return (
          <div
            key={tab.id}
            id={`treatment-panel-${tab.id}`}
            className={styles.panel}
            role="tabpanel"
            aria-labelledby={`treatment-tab-${tab.id}`}
            data-tab-panel={tab.id}
            hidden={selected ? undefined : true}
          >
            {panelAnchorIds(tab).map((anchorId) => (
              <span key={anchorId} id={anchorId} className={styles.anchor} />
            ))}
            <div className={styles.panelGrid}>
              <div className={styles.panelIntro}>
                <div className={styles.photo}>
                  <MediaImage
                    src={getCategoryImage(tab.imageSlug)}
                    alt={tab.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 360px"
                  />
                </div>
                <p className={styles.panelLead}>{tab.intro}</p>
                <a className={styles.consultLink} href="#consultation">
                  Not sure what you need? Book a consultation&nbsp;→
                </a>
              </div>
              <ul className={styles.treatmentList}>
                {rows.map((service) => (
                  <TreatmentRow
                    key={service.slug}
                    service={service}
                    open={openRows[tab.id] === service.slug}
                    onToggle={() => toggleRow(tab.id, service.slug)}
                  />
                ))}
              </ul>
            </div>
          </div>
        );
      })}

      <div className={styles.menuFoot}>
        <p>Prices are starting points. Erica confirms your plan and price at your consultation.</p>
        <a href={siteConfig.bookingUrl} className={ui.btnPrimary} target="_blank" rel="noopener noreferrer">
          Book Appointment
        </a>
      </div>
    </div>
  );
}
