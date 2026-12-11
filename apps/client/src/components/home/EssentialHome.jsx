import { siteConfig, testimonials, trustCards } from "@/config/site";
import { images, getCategoryImage, getEricaImageAlt } from "@/config/images";
import { getDepartmentMenu } from "@/content/services";
import { ContactForm } from "@/components/forms/ContactForm";
import { BrushStrokeMotif } from "@/components/icons/BrandMotif";
import {
  Hero,
  MediaImage,
  SectionHeading,
  Testimonial,
  TrustCards,
} from "@/components/ui";
import ui from "@/components/ui/ui.module.css";
import styles from "./home.module.css";

const FAQ = [
  {
    q: "Where is Artful Aesthetic Medicine?",
    a: "Artful Aesthetic Medicine is at 811 Englewood Pkwy, Englewood CO 80110. Hours are Monday–Friday 9am–4pm. Call 303.901.3381 or book through our online scheduler.",
  },
  {
    q: "What treatments are booked most?",
    a: "Beyond Botox and filler, patients frequently book Sculptra for gradual collagen support and microneedling for texture, pores, and acne scarring. Lip filler is one of the most requested treatments for clients who want balanced volume and shape.",
  },
  {
    q: "How does booking work?",
    a: "Choose Book to open our scheduler in a new tab, pick a time, and confirm your visit there. For questions beforehand, call or text 303.901.3381.",
  },
  {
    q: "Do I need a consultation first?",
    a: "A consultation maps where treatment will help most and confirms candidacy from your health history and goals. Book one when you want a plan before choosing a service.",
  },
  {
    q: "Do you see patients from the Denver area?",
    a: "Yes. The studio is in Englewood, and patients from Englewood, Greenwood Village, Centennial, and across the Denver area are welcome.",
  },
  {
    q: "Is Botox available at the Englewood studio?",
    a: "Yes. We offer Botox and related options such as Letybo, Dysport, and Daxxify, with dosing tailored to your goals. Many patients start with a consultation to choose the right product and plan.",
  },
];

function splitSentences(text) {
  const normalized = text.replace(/\s*\n+\s*/g, " ").trim();
  const parts = normalized
    .split(/(?<=[.!?])\s+(?=[A-Z“"])/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  return parts.length ? parts : [normalized];
}

function priceLabel(pricing) {
  return pricing?.label || null;
}

function priceDetail(pricing) {
  if (!pricing?.items || pricing.items.length < 2) return "";
  return pricing.items
    .map((item) => {
      const unit = item.unit ? ` ${item.unit}` : "";
      const note = item.note ? ` (${item.note})` : "";
      return `${item.name}: ${item.amount}${unit}${note}.`;
    })
    .join(" ");
}

function specificImage(slug) {
  const entry = images.services[slug];
  if (!entry) return null;
  return Array.isArray(entry) ? entry[0] : entry;
}

function BookLink() {
  return (
    <a href={siteConfig.bookingUrl} className={styles.bookLink} target="_blank" rel="noopener noreferrer">
      Book
    </a>
  );
}

export function EssentialHome() {
  const departments = getDepartmentMenu();

  return (
    <>
      <Hero
        id="top"
        eyebrow="Englewood, Colorado"
        titleLines={siteConfig.heroHeadline}
        subtitle="Aesthetic medicine in Englewood, CO, serving the Denver area."
        primaryCta={{ label: "Book Appointment", href: siteConfig.bookingUrl }}
        secondaryCta={{ label: "Explore Treatments", href: "#treatments" }}
        image={images.hero}
        showScrollIndicator
      />

      <section id="treatments" className="section section--surface">
        <div className="container">
          <SectionHeading eyebrow="The Studio" title="What We Offer" />
          <p className={styles.intro}>{siteConfig.description}</p>

          <nav className={ui.deptQuickNav} aria-label="Jump to a department">
            <div className={ui.deptQuickNavTrack}>
              {departments.map((dept) => (
                <a key={dept.slug} href={`#${dept.slug}`} className={ui.deptQuickNavLink}>
                  {dept.shortTitle}
                </a>
              ))}
            </div>
          </nav>

          {departments.map((dept) => {
            const imageAlt =
              dept.slug === "microblading"
                ? getEricaImageAlt("microblading")
                : `${dept.title} at Artful Aesthetic Medicine`;

            return (
              <section key={dept.slug} id={dept.slug} className={styles.category} aria-labelledby={`${dept.slug}-title`}>
                <div className={styles.categoryHead}>
                  <div className={styles.categoryMedia}>
                    <MediaImage
                      src={getCategoryImage(dept.slug)}
                      alt={imageAlt}
                      fill
                      sizes="(max-width: 800px) 100vw, 220px"
                    />
                  </div>
                  <div className={styles.categoryCopy}>
                    <p className={styles.categoryEyebrow}>{dept.tagline}</p>
                    <h3 id={`${dept.slug}-title`} className={styles.categoryTitle}>
                      {dept.title}
                    </h3>
                    <p className={styles.categoryDesc}>{dept.description}</p>
                  </div>
                </div>

                {dept.treatments.map((treatment) => {
                  const sentences = splitSentences(treatment.description);
                  const lead = sentences.slice(0, 2).join(" ");
                  const moreCopy = sentences.slice(2, 6).join(" ");
                  const prices = priceDetail(treatment.pricing);
                  const more = [moreCopy, prices].filter(Boolean).join(" ");
                  const photo = specificImage(treatment.slug);
                  const treatmentId = treatment.slug === dept.slug ? undefined : treatment.slug;
                  const price = priceLabel(treatment.pricing);

                  return (
                    <article
                      key={treatment.slug}
                      id={treatmentId}
                      className={`${styles.treatment} ${photo ? "" : styles.treatmentPlain}`}
                    >
                      {photo && (
                        <div className={styles.thumb}>
                          <MediaImage
                            src={photo}
                            alt={`${treatment.title} at Artful Aesthetic Medicine`}
                            fill
                            sizes="96px"
                          />
                        </div>
                      )}
                      <div>
                        <h4 className={styles.treatmentName}>{treatment.title}</h4>
                        <p className={styles.treatmentLead}>{lead}</p>
                        {more && (
                          <details className={styles.more}>
                            <summary>More</summary>
                            <p>{more}</p>
                          </details>
                        )}
                      </div>
                      <div className={styles.treatmentMeta}>
                        {price && <p className={styles.price}>{price}</p>}
                        <BookLink />
                      </div>
                    </article>
                  );
                })}
              </section>
            );
          })}

          <p className={styles.help}>
            Not sure where to start? <a href="#consultation">Book a consultation</a> and we&apos;ll guide you.
            Conveniently located in Englewood, we welcome patients from across the Denver area.
          </p>
        </div>
      </section>

      <section id="consultation" className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Consultation"
            title="A plan made for you"
            subtitle="We'll understand your goals and craft a plan around them. Booking opens our scheduler in a new tab."
          />
          <TrustCards cards={trustCards} />
          <div className={styles.consultAction}>
            <a href={siteConfig.bookingUrl} className={ui.btnPrimary} target="_blank" rel="noopener noreferrer">
              Book a consultation
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="section section--surface">
        <div className="container">
          <div className={ui.aboutSection}>
            <div className={ui.aboutCopy}>
              <h2 className={ui.aboutTitle}>{siteConfig.founder.name}</h2>
              <p className={ui.aboutText}>
                {siteConfig.founder.jobTitle} with 10+ years in injectables and microblading — known for
                precision, natural results, and personalized care.
              </p>
              <p className={styles.director}>{siteConfig.director} is the medical director.</p>
            </div>
            <div className={ui.aboutImage}>
              <MediaImage
                src={images.erica.src}
                alt={images.erica.alt}
                fill
                sizes="(max-width: 768px) 100vw, 420px"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Client review">
        <div className="container">
          <Testimonial quote={testimonials[0].quote} author={testimonials[0].author} />
        </div>
      </section>

      <section id="faq" className="section section--surface">
        <div className="container">
          <SectionHeading eyebrow="Questions" title="Before you visit" />
          <div className={styles.faqList}>
            {FAQ.map((item) => (
              <details key={item.q} className={styles.faqItem}>
                <summary>{item.q}</summary>
                <p className={styles.faqAnswer}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="section">
        <div className="container">
          <SectionHeading eyebrow="The studio" title="Visit" />
          <div className={styles.visitGrid}>
            <div>
              <p className={styles.visitLabel}>Address</p>
              <p className={styles.visitValue}>
                <a href={siteConfig.address.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                </a>
              </p>
            </div>
            <div>
              <p className={styles.visitLabel}>Hours</p>
              <ul className={styles.hoursList}>
                {siteConfig.hours.map((hour) => (
                  <li key={hour.days}>
                    {hour.days}: {hour.time}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={styles.visitLabel}>Phone</p>
              <p className={styles.visitValue}>
                <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
              </p>
            </div>
          </div>
          <p className={styles.visitNote}>
            Artful Aesthetic Medicine is based in Englewood, Colorado. Patients from Englewood, Greenwood
            Village, Centennial, and across the Denver area are welcome.
          </p>
        </div>
      </section>

      <section id="contact" className="section section--surface">
        <div className="container">
          <div className={styles.contactGrid}>
            <div>
              <SectionHeading eyebrow="Contact" title="Send a message" align="left" />
              <p className={styles.contactValue}>
                <span className={styles.contactLabel}>Phone</span>
                <br />
                <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
              </p>
              <p className={styles.contactValue}>
                <span className={styles.contactLabel}>Text</span>
                <br />
                <a href={siteConfig.smsHref}>{siteConfig.phone}</a>
              </p>
              <p className={styles.contactValue}>
                <span className={styles.contactLabel}>Email</span>
                <br />
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section id="book" className={ui.storefrontCta}>
        <BrushStrokeMotif className={ui.storefrontCtaMotif} />
        <div className={`container ${styles.bookSection}`}>
          <h2 className={ui.storefrontCtaTitle}>Ready to visit?</h2>
          <div className={styles.bookActions}>
            <a href={siteConfig.bookingUrl} className={ui.btnPrimary} target="_blank" rel="noopener noreferrer">
              Book Appointment
            </a>
            <div className={ui.storefrontCtaMeta}>
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
              {siteConfig.hours
                .filter((hour) => hour.days === "Mon – Fri")
                .map((hour) => (
                  <span key={hour.days}>
                    {hour.days}: {hour.time}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
