import { siteConfig, testimonials, trustCards } from "@/config/site";
import { images } from "@/config/images";
import { ContactForm } from "@/components/forms/ContactForm";
import { TreatmentsMenu } from "@/components/home/TreatmentsMenu";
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

export function EssentialHome() {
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

      <section id="treatments" className={`section section--surface ${styles.treatments}`}>
        <div className="container">
          <SectionHeading eyebrow="The Studio" title="What We Offer" />
          <p className={styles.intro}>{siteConfig.description}</p>
          <TreatmentsMenu />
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
          <div className={styles.visitLayout}>
            <div className={styles.visitDetails}>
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
              <a
                id="book"
                href={siteConfig.bookingUrl}
                className={`${ui.btnPrimary} ${styles.visitBook}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Appointment
              </a>
            </div>
            <div id="contact">
              <h3 className={styles.formTitle}>Send a message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
