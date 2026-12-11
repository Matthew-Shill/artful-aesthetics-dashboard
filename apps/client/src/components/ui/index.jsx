import Link from "next/link";
import styles from "../ui/ui.module.css";
import { MediaImage } from "./MediaImage";
import { CategoryIcon } from "../icons/CategoryIcons";
import { BrushStrokeMotif } from "../icons/BrandMotif";
import {
  ExpertCareIcon,
  NaturalResultsIcon,
  PersonalizedPlanIcon,
} from "../icons/TrustIcons";

export { MediaImage };
export { Button } from "./Button";
export { Accordion } from "./Accordion";
export { StickyBookBar } from "./StickyBookBar";
export { MangomintEmbed } from "./MangomintEmbed";

export function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  return (
    <div
      className={`${styles.sectionHeading} ${align === "left" ? styles.sectionHeadingLeft : ""}`}
      style={{ textAlign: align }}
    >
      {eyebrow && <span className={styles.sectionHeadingEyebrow}>{eyebrow}</span>}
      <h2 className={styles.sectionHeadingTitle}>{title}</h2>
      {subtitle && <p className={styles.sectionHeadingSubtitle}>{subtitle}</p>}
    </div>
  );
}

function HeroCta({ cta, variant = "primary" }) {
  if (!cta) return null;
  const isExternal = cta.href?.startsWith("http");
  const isProtocol = /^(sms|tel|mailto):/i.test(cta.href || "");
  const isAnchor = cta.href?.startsWith("#") || cta.href?.startsWith("/#");
  const className = variant === "outline" ? styles.heroBtnOutlineLight : styles.btnPrimary;

  if (isExternal) {
    return (
      <a href={cta.href} target="_blank" rel="noopener noreferrer" className={className}>
        {cta.label}
      </a>
    );
  }

  if (isProtocol || isAnchor) {
    return (
      <a href={cta.href} className={className}>
        {cta.label}
      </a>
    );
  }

  return (
    <Link href={cta.href} className={className}>
      {cta.label}
    </Link>
  );
}

export function Hero({
  id,
  eyebrow,
  title,
  titleLines,
  subtitle,
  primaryCta,
  secondaryCta,
  image,
  video,
  compact = false,
  showScrollIndicator = false,
}) {
  const heroVideo = compact ? null : (video ?? image?.video);
  const showSideImage = !compact && image && !heroVideo;

  return (
    <section
      id={id}
      className={`${styles.hero} ${compact ? styles.heroCompact : ""} ${heroVideo ? styles.heroVideo : ""}`}
    >
      <div className={styles.heroBg} />
      {heroVideo && (
        <div className={styles.heroVideoBg}>
          {image?.src && (
            <MediaImage
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="100vw"
            />
          )}
          <video
            muted
            playsInline
            autoPlay
            loop
            preload="metadata"
            poster={image?.src}
            aria-hidden="true"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        </div>
      )}
      {compact && image && (
        <div className={styles.heroImageBg}>
          <MediaImage src={image.src} alt={image.alt} fill priority sizes="100vw" />
        </div>
      )}
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          {eyebrow && <p className={styles.heroEyebrow}>{eyebrow}</p>}
          <h1 className={styles.heroTitle}>
            {titleLines ? (
              titleLines.map((line, i) => (
                <span key={line} className={i > 0 ? styles.heroTitleAccent : undefined}>
                  {line}
                  {i < titleLines.length - 1 && <br />}
                </span>
              ))
            ) : (
              title
            )}
          </h1>
          {subtitle && <h2 className={styles.heroSubtitle}>{subtitle}</h2>}
          {(primaryCta || secondaryCta) && (
            <div className={styles.heroActions}>
              <HeroCta cta={primaryCta} />
              <HeroCta cta={secondaryCta} variant="outline" />
            </div>
          )}
        </div>

        {showSideImage && (
          <div className={styles.heroVisual}>
            <MediaImage
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 540px"
            />
          </div>
        )}
      </div>
      {showScrollIndicator && (
        <a href="#treatments" className={styles.heroScroll} aria-label="Explore treatments">
          <span className={styles.heroScrollLine} />
          <span className={styles.heroScrollText}>Explore</span>
        </a>
      )}
    </section>
  );
}

export function TreatmentDepartments({ departments }) {
  return (
    <div className={styles.treatmentMenu}>
      {departments.map((dept) => (
        <article key={dept.slug} id={dept.id} className={styles.deptCard}>
          <Link href={`/services/${dept.slug}`} className={styles.deptCardMedia} tabIndex={-1} aria-hidden="true">
            {dept.imageSrc ? (
              <MediaImage
                src={dept.imageSrc}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 400px"
              />
            ) : (
              <div className={styles.serviceCardImageFallback}>{dept.title}</div>
            )}
            <span className={styles.deptCardCount}>
              {dept.treatmentCount} treatment{dept.treatmentCount === 1 ? "" : "s"}
            </span>
          </Link>

          <div className={styles.deptCardBody}>
            <div className={styles.deptCardHeader}>
              <div>
                <h3 className={styles.deptCardTitle}>
                  <Link href={`/services/${dept.slug}`}>{dept.title}</Link>
                </h3>
              </div>
            </div>

            <div className={styles.deptCardTreatments}>
              <p className={styles.deptCardTreatmentsLabel}>
                {dept.treatmentCount === 1 ? "Jump to treatment" : "Jump to a treatment"}
              </p>
              <ul className={styles.deptCardTreatmentList}>
                {dept.treatments.map((treatment) => (
                  <li key={treatment.slug}>
                    <Link
                      href={`/services/${treatment.category}/${treatment.slug}`}
                      className={styles.deptCardTreatmentLink}
                    >
                      {treatment.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link href={`/services/${dept.slug}`} className={styles.deptCardCta}>
              Browse {dept.shortTitle || dept.title} overview →
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function DepartmentTile({ slug, title, tagline, href, imageSrc, imageAlt }) {
  return (
    <Link href={href} className={styles.departmentTile}>
      <div className={styles.departmentTileImage}>
        {imageSrc ? (
          <MediaImage src={imageSrc} alt={imageAlt || title} fill sizes="(max-width: 768px) 100vw, 500px" />
        ) : (
          <div className={styles.serviceCardImageFallback}>{title}</div>
        )}
        <div className={styles.departmentTileOverlay}>
          <span className={styles.departmentTileTagline}>{tagline}</span>
          <span className={styles.departmentTileChip}>Explore →</span>
        </div>
      </div>
      <div className={styles.departmentTileFooter}>
        <span className={styles.departmentTileIcon}>
          <CategoryIcon slug={slug} />
        </span>
        <h3 className={styles.departmentTileTitle}>{title}</h3>
      </div>
    </Link>
  );
}

export function ServiceCard({ title, description, href, imageSrc, imageAlt, categoryTitle, price, variant = "default" }) {
  return (
    <Link href={href} className={`${styles.serviceCard} ${variant === "overlay" ? styles.serviceCardOverlay : ""}`}>
      <div className={styles.serviceCardImage}>
        {imageSrc ? (
          <MediaImage src={imageSrc} alt={imageAlt || title} fill sizes="(max-width: 768px) 100vw, 400px" />
        ) : (
          <div className={styles.serviceCardImageFallback}>{categoryTitle || title}</div>
        )}
        {variant === "overlay" && (
          <div className={styles.serviceCardHoverOverlay}>
            <span className={styles.serviceCardHoverChip}>Explore →</span>
          </div>
        )}
      </div>
      <div className={styles.serviceCardBody}>
        <h3 className={styles.serviceCardTitle}>{title}</h3>
        {description && <p className={styles.serviceCardDesc}>{description}</p>}
        {price && <p className={styles.serviceCardPrice}>{price}</p>}
        <span className={styles.serviceCardLink}>Explore →</span>
      </div>
    </Link>
  );
}

const TRUST_ICONS = [ExpertCareIcon, NaturalResultsIcon, PersonalizedPlanIcon];

export function TrustCards({ cards }) {
  return (
    <div className={styles.trustGrid}>
      {cards.map((card, i) => {
        const Icon = TRUST_ICONS[i] ?? ExpertCareIcon;
        return (
          <div key={card.title} className={styles.trustCard}>
            <span className={styles.trustCardIcon}>
              <Icon />
            </span>
            <h3 className={styles.trustCardTitle}>{card.title}</h3>
            <p className={styles.trustCardDesc}>{card.description}</p>
          </div>
        );
      })}
    </div>
  );
}

export function StorefrontCTA({ quote, author, bookingUrl, phone, phoneHref, hours }) {
  return (
    <section className={styles.storefrontCta}>
      <BrushStrokeMotif className={styles.storefrontCtaMotif} />
      <div className={`container ${styles.storefrontCtaInner}`}>
        <blockquote className={styles.storefrontCtaQuote}>
          <p>&ldquo;{quote}&rdquo;</p>
          <footer>— {author}</footer>
        </blockquote>
        <div className={styles.storefrontCtaAction}>
          <h2 className={styles.storefrontCtaTitle}>Ready to visit?</h2>
          <a href={bookingUrl} className={styles.btnPrimary} {...(String(bookingUrl).startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            Book Appointment
          </a>
          <div className={styles.storefrontCtaMeta}>
            <a href={phoneHref}>{phone}</a>
            {hours?.map((h) => (
              <span key={h.days}>
                {h.days}: {h.time}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BookingCTA({ title, text, bookingUrl, compact = false }) {
  return (
    <div className={`${styles.bookingCta} ${compact ? styles.bookingCtaCompact : ""}`}>
      <h2 className={styles.bookingCtaTitle}>{title}</h2>
      {text && <p className={styles.bookingCtaText}>{text}</p>}
      <a href={bookingUrl} className={styles.btnPrimary} {...(String(bookingUrl).startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        Book Appointment
      </a>
    </div>
  );
}

export function Testimonial({ quote, author }) {
  return (
    <blockquote className={styles.testimonial}>
      <p className={styles.testimonialQuote}>&ldquo;{quote}&rdquo;</p>
      <footer className={styles.testimonialAuthor}>— {author}</footer>
    </blockquote>
  );
}

export function BlogCard({ title, excerpt, href, category, imageSrc, imageAlt }) {
  return (
    <Link href={href} className={styles.blogCard}>
      <div className={styles.blogCardImage}>
        {imageSrc && (
          <MediaImage src={imageSrc} alt={imageAlt || title} fill sizes="(max-width: 768px) 100vw, 400px" />
        )}
      </div>
      <div className={styles.blogCardBody}>
        {category && <p className={styles.blogCardCategory}>{category}</p>}
        <h3 className={styles.blogCardTitle}>{title}</h3>
        <p className={styles.blogCardExcerpt}>{excerpt}</p>
        <span className={styles.blogCardLink}>Read More →</span>
      </div>
    </Link>
  );
}
