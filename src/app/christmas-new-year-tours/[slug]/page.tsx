import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  MapPin,
  Mountain,
  Sparkles,
  X,
} from "lucide-react";

import { FestiveContact } from "@/components/festive/FestiveContact";
import { formatDepartureRange } from "@/components/festive/formatDeparture";
import { formatPrice, getStartingPrice, priceWithGst } from "@/components/festive/pricing";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { festiveDepartureNote, festivePackages } from "@/data/festive-packages";
import { festiveGstPercent, festivePriceNote, festivePricing } from "@/data/festive-pricing";
import {
  absoluteUrl,
  breadcrumbData,
  createMetadata,
  organizationId,
} from "@/lib/seo";
import styles from "./detail.module.css";

type FestiveDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return festivePackages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: FestiveDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const trip = festivePackages.find((item) => item.slug === slug);
  if (!trip) notFound();

  return createMetadata({
    title: `${trip.shortTitle} | Winter Tours 2026-27`,
    description: trip.departures.length
      ? `Plan ${trip.shortTitle} for Christmas 2026 or New Year 2027. Explore the ${trip.duration.toLowerCase()} itinerary, inclusions and departure options with ExploreYatri.`
      : `Explore ${trip.shortTitle}: ${trip.duration.toLowerCase()} in ${trip.region}. View the winter itinerary and ask ExploreYatri about your preferred holiday dates.`,
    path: `/christmas-new-year-tours/${trip.slug}`,
    image: trip.image,
    imageAlt: trip.imageAlt,
    imageWidth: 1536,
    imageHeight: 1024,
    keywords: [trip.shortTitle, `${trip.region} winter tour`, "Christmas 2026 holidays", "New Year 2027 tour packages", "ExploreYatri"],
  });
}

function ServiceList({ items, excluded = false }: { items: string[]; excluded?: boolean }) {
  const Icon = excluded ? X : Check;
  return (
    <ul className={styles.serviceList}>
      {items.map((item) => (
        <li key={item}>
          <Icon size={16} aria-hidden="true" className={excluded ? styles.excludedIcon : styles.includedIcon} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function FestiveDetailPage({ params }: FestiveDetailProps) {
  const { slug } = await params;
  const trip = festivePackages.find((item) => item.slug === slug);
  if (!trip) notFound();

  const tripPath = `/christmas-new-year-tours/${trip.slug}`;
  const hasFestiveExtras = trip.festiveInclusions.length > 0 || trip.festiveExclusions.length > 0;
  const priceVariants = festivePricing[trip.slug] ?? [];
  const startingPrice = getStartingPrice(trip.slug);

  return (
    <>
      <main className={styles.page}>
        <JsonLd data={breadcrumbData([
          { name: "Home", path: "/" },
          { name: "Christmas & New Year Tours", path: "/christmas-new-year-tours" },
          { name: trip.title, path: tripPath },
        ])} />
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          "@id": absoluteUrl(`${tripPath}#trip`),
          name: trip.title,
          description: trip.summary,
          url: absoluteUrl(tripPath),
          image: absoluteUrl(trip.image),
          touristType: trip.category,
          itinerary: {
            "@type": "ItemList",
            itemListElement: trip.itinerary.map((day, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `Day ${day.day}: ${day.title}`,
              description: day.description,
            })),
          },
          provider: { "@id": organizationId },
        }} />

        <section className={styles.intro}>
          <Container>
            <Link href="/christmas-new-year-tours" className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" /> All Christmas & New Year tours
            </Link>
            <div className={styles.introGrid}>
              <div className={styles.introCopy}>
                <span className={styles.eyebrow}>
                  <Sparkles size={14} aria-hidden="true" /> ExploreYatri winter collection
                </span>
                <h1>{trip.title}</h1>
                <p className={styles.summary}>{trip.summary}</p>
                <div className={styles.tripFacts}>
                  <span><MapPin size={16} aria-hidden="true" /> {trip.region}</span>
                  <span><Clock3 size={16} aria-hidden="true" /> {trip.duration}</span>
                  <span><Mountain size={16} aria-hidden="true" /> {trip.category}</span>
                </div>
                <p className={styles.transitNote}>{trip.transitNote}</p>
              </div>
              <div className={styles.heroImage}>
                <Image src={trip.image} alt={trip.imageAlt} fill preload sizes="(max-width: 767px) 100vw, (max-width: 1280px) 43vw, 520px" className={styles.coverImage} />
                <div className={styles.imageCaption}>
                  <span>{trip.region}</span>
                  <strong>Your next winter story.</strong>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <Container>
          <nav className={styles.sectionLinks} aria-label="Package sections">
            <a href="#highlights">Highlights</a>
            <a href="#pricing">Package prices</a>
            <a href="#itinerary">Day-wise itinerary</a>
            <a href="#inclusions">Inclusions & exclusions</a>
            <a href="#departures">Departure dates</a>
          </nav>

          <div className={styles.contentGrid}>
            <div className={styles.mainContent}>
              <section id="highlights" className={styles.section}>
                <p className={styles.eyebrow}>The places. The moments.</p>
                <h2>Journey highlights</h2>
                <ul className={styles.highlights}>
                  {trip.highlights.map((highlight) => (
                    <li key={highlight}><Check size={16} aria-hidden="true" /><span>{highlight}</span></li>
                  ))}
                </ul>
              </section>

              <section id="pricing" className={styles.section}>
                <p className={styles.eyebrow}>Find the right sharing option</p>
                <h2>Package prices</h2>
                <p className={styles.sectionDescription}>{festivePriceNote}</p>
                <div className={styles.priceVariants}>
                  {priceVariants.map((variant) => (
                    <div className={styles.priceVariant} key={variant.id} data-price-variant={variant.id}>
                      <div className={styles.priceVariantHeading}>
                        <h3>{variant.label}</h3>
                        {variant.origin && !variant.label.toLowerCase().includes(variant.origin.toLowerCase()) && <span>{variant.origin}</span>}
                      </div>
                      <dl className={styles.sharingRates}>
                        {(["double", "triple", "quad"] as const).map((sharing) => {
                          const amount = variant.rates[sharing];
                          return (
                            <div className={styles.sharingRate} key={sharing}>
                              <dt>{sharing === "double" ? "Double" : sharing === "triple" ? "Triple" : "Quad"} sharing</dt>
                              <dd>
                                {amount === null ? (
                                  <span className={styles.unquotedRate}>On request</span>
                                ) : (
                                  <>
                                    <strong>{formatPrice(amount)}</strong>
                                    <span className={styles.baseTaxNote}>+ {festiveGstPercent}% GST / person</span>
                                    <span className={styles.taxInclusiveRate}>{formatPrice(priceWithGst(amount), true)} incl. GST</span>
                                  </>
                                )}
                              </dd>
                            </div>
                          );
                        })}
                      </dl>
                      {variant.note && <p className={styles.variantNote}>{variant.note}</p>}
                    </div>
                  ))}
                </div>
                {!priceVariants.length && <p className={styles.sectionDescription}>Share your travel dates and preferred sharing option with ExploreYatri for your quote.</p>}
              </section>

              <section id="itinerary" className={styles.section}>
                <p className={styles.eyebrow}>A little adventure, every day</p>
                <h2>Your day-wise itinerary</h2>
                <p className={styles.sectionDescription}>Overnight journeys and arrival days are shown separately from the core stay duration.</p>
                <div className={styles.itinerary}>
                  {trip.itinerary.map((day, index) => (
                    <details key={day.day} className={styles.day} open={index === 0}>
                      <summary>
                        <span className={styles.dayNumber}>Day {day.day}</span>
                        <span className={styles.dayTitle}>{day.title}</span>
                        <ChevronDown size={18} className={styles.dayChevron} aria-hidden="true" />
                      </summary>
                      <p>{day.description}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section id="inclusions" className={styles.section}>
                <p className={styles.eyebrow}>Plan with clarity</p>
                <h2>What&apos;s in your package</h2>
                <div className={styles.servicesGrid}>
                  <div className={styles.servicePanel}>
                    <h3><Check size={18} aria-hidden="true" /> Standard inclusions</h3>
                    <ServiceList items={trip.inclusions} />
                  </div>
                  <div className={styles.servicePanel}>
                    <h3><X size={18} aria-hidden="true" /> Standard exclusions</h3>
                    <ServiceList items={trip.exclusions} excluded />
                  </div>
                </div>
                {hasFestiveExtras && (
                  <div className={styles.festiveExtras}>
                    <span className={styles.eyebrow}><Sparkles size={14} aria-hidden="true" /> Festive edition</span>
                    <h3>Christmas & New Year arrangements</h3>
                    <p>These arrangements apply only to the festive edition. Confirm the final services and celebration details with ExploreYatri when you enquire.</p>
                    {trip.festiveInclusions.length > 0 && <ServiceList items={trip.festiveInclusions} />}
                    {trip.festiveExclusions.length > 0 && (
                      <>
                        <h4>Additional festive exclusions</h4>
                        <ServiceList items={trip.festiveExclusions} excluded />
                      </>
                    )}
                  </div>
                )}
              </section>

              {trip.notes.length > 0 && (
                <section className={`${styles.section} ${styles.travelNotes}`}>
                  <p className={styles.eyebrow}>Before you set off</p>
                  <h2>Good to know</h2>
                  <ul>{trip.notes.map((note) => <li key={note}>{note}</li>)}</ul>
                  <p className={styles.termsLink}>Review ExploreYatri&apos;s <Link href="/terms">booking terms & conditions</Link> before confirming your trip.</p>
                </section>
              )}

              <Link href="/christmas-new-year-tours" className={styles.browseLink}>
                Explore more winter escapes <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <aside className={styles.sidebar} aria-label="Departure dates and package enquiry">
              <section id="departures" className={styles.departurePanel}>
                <div className={styles.priceNote} data-price-summary={trip.slug}>
                  <span>Indicative price from</span>
                  <strong>{startingPrice ? formatPrice(startingPrice.amount) : "Price on request"}</strong>
                  {startingPrice ? (
                    <>
                      <p className={styles.summaryTax}>Per person + {festiveGstPercent}% GST · {startingPrice.sharing} sharing</p>
                      <p>{startingPrice.variant.label}{startingPrice.variant.origin && !startingPrice.variant.label.toLowerCase().includes(startingPrice.variant.origin.toLowerCase()) ? ` · ${startingPrice.variant.origin}` : ""}</p>
                      <p>{formatPrice(priceWithGst(startingPrice.amount), true)} per person including GST.</p>
                    </>
                  ) : <p>Ask for your final quote, departure point, stay details and available sharing options.</p>}
                  <a href="#pricing">See all sharing prices <ArrowUpRight size={14} aria-hidden="true" /></a>
                  <p className={styles.summaryPriceNotice}>Final price and availability confirmed by ExploreYatri for your selected dates.</p>
                </div>
                <p className={styles.eyebrow}><CalendarDays size={14} aria-hidden="true" /> Plan your holiday</p>
                <h2>{trip.departures.length > 0 ? "Indicative departures" : "Choose your travel dates"}</h2>
                {trip.departures.length > 0 ? (
                  <>
                    <p className={styles.dateNotice}>{festiveDepartureNote}</p>
                    <div className={styles.departureList}>
                      {trip.departures.map((departure) => {
                        const message = `Hello ExploreYatri, I am interested in ${trip.title}, ${departure.label} (${formatDepartureRange(departure)}). Please confirm the dates, availability, final inclusions and price.`;
                        const enquiryUrl = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
                        return (
                          <div className={styles.departure} key={`${departure.label}-${departure.startDate}`}>
                            <span className={styles.departureLabel}>{departure.label}</span>
                            <strong>{formatDepartureRange(departure)}</strong>
                            {departure.note && <p>{departure.note}</p>}
                            <a href={enquiryUrl} target="_blank" rel="noopener noreferrer">Enquire for this departure <ArrowUpRight size={14} aria-hidden="true" /></a>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className={styles.dateNotice}>This seasonal itinerary has no fixed Christmas or New Year batch yet. Share your preferred dates with ExploreYatri for a personalized plan and availability.</p>
                )}
              </section>
              <div className={styles.contactWrap}>
                <FestiveContact packageTitle={trip.title} />
              </div>
            </aside>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
