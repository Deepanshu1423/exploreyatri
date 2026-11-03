"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin, MessageCircle, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import type { FestivePackage } from "@/data/festive-packages";
import { festiveWhatsAppUrl } from "./FestiveContact";
import { formatDepartureRange } from "./formatDeparture";
import { formatPrice, getStartingPrice, startingPriceLabel, type PriceFilter } from "./pricing";
import styles from "./festive.module.css";

export type FestiveCardPackage = Pick<FestivePackage,
  "slug" | "title" | "shortTitle" | "region" | "duration" | "summary" | "image" | "imageAlt" | "highlights" | "departures"
>;

const filters = [
  { value: "all", label: "All journeys" },
  { value: "christmas", label: "Christmas" },
  { value: "new-year", label: "New Year" },
  { value: "on-request", label: "Dates on request" },
] as const;

export function FestiveListing({ packages }: { packages: FestiveCardPackage[] }) {
  const [filter, setFilter] = useState<PriceFilter>("all");
  const [query, setQuery] = useState("");
  const visible = packages.filter(item => {
    const matchesEdition = filter === "all" || (filter === "on-request"
      ? item.departures.length === 0
      : item.departures.some(departure => departure.edition === filter));
    const searchText = `${item.title} ${item.region} ${item.highlights.join(" ")}`.toLowerCase();
    return matchesEdition && searchText.includes(query.trim().toLowerCase());
  });

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Filter tours by holiday">
          {filters.map(item => (
            <button key={item.value} type="button" aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>
              {item.label}
            </button>
          ))}
        </div>
        <label className={styles.search}>
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search tours or destinations</span>
          <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find your destination" />
        </label>
      </div>
      <p className={styles.resultCount} role="status">{visible.length} {visible.length === 1 ? "journey" : "journeys"} to make the season yours</p>
      <div className={styles.grid}>
        {visible.map(item => {
          const departures = filter === "christmas" || filter === "new-year"
            ? item.departures.filter(departure => departure.edition === filter)
            : item.departures;
          const displayedDepartures = filter === "christmas" || filter === "new-year"
            ? departures.slice(0, 2)
            : (["christmas", "new-year"] as const).flatMap(edition => {
              const departure = departures.find(option => option.edition === edition);
              return departure ? [departure] : [];
            });
          const remainingDepartures = departures.length - displayedDepartures.length;
          const href = `/christmas-new-year-tours/${item.slug}`;
          const price = getStartingPrice(item.slug, filter);
          return (
            <article key={item.slug} className={styles.card}>
              <Link href={href} className={styles.cardImage} aria-label={`Explore ${item.title}`}>
                <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw" className={styles.coverImage} />
                <span className={styles.imageShade} />
                <span className={styles.cardBadge}><Sparkles size={12} aria-hidden="true" /> {item.departures.length ? "Festive escape" : "Winter collection"}</span>
                <span className={styles.cardLocation}><MapPin size={14} aria-hidden="true" />{item.region}</span>
              </Link>
              <div className={styles.cardBody}>
                <h3><Link href={href} title={item.title}>{item.shortTitle}</Link></h3>
                <div className={styles.cardMeta}>
                  <p className={styles.duration} title={`${item.duration} plus overnight travel`}><Clock3 size={13} aria-hidden="true" />{item.duration.replace(/\s*Nights?/, "N").replace(/\s*Days?/, "D")}</p>
                  {price && <div className={styles.cardPrice} data-price-summary={item.slug}>
                    <span>{startingPriceLabel(price.variant)}</span>
                    <strong>{formatPrice(price.amount)}</strong>
                  </div>}
                </div>
                {price && <p className={styles.cardPriceNote} title={price.variant.label}>Indicative / person · {price.sharing} sharing · +5% GST{price.variant.origin ? ` · ${price.variant.origin}` : ""}</p>}
                <div className={styles.departures}>
                  {displayedDepartures.length ? displayedDepartures.map((departure, index) => (
                    <div key={`${departure.edition}-${departure.startDate}-${index}`} className={styles.departureRow}>
                      <span><i aria-hidden="true" />{departure.edition === "christmas" ? "Christmas" : "New Year"}</span>
                      <span>{formatDepartureRange(departure)}</span>
                    </div>
                  )) : <p className={styles.onRequest}>Your dates, your winter escape.<br />Ask us for a personalized departure.</p>}
                  <div className={styles.departureFooter}>
                    <span>{departures.length ? "Proposed dates · confirm with us" : "Dates on request"}</span>
                    {remainingDepartures > 0 && <Link href={`${href}#departures`}>+{remainingDepartures} option{remainingDepartures > 1 ? "s" : ""}</Link>}
                  </div>
                </div>
                <div className={styles.cardActions}>
                  <Link href={href} className={styles.detailsLink}>View trip <ArrowRight size={15} aria-hidden="true" /></Link>
                  <a href={festiveWhatsAppUrl(item.title)} target="_blank" rel="noopener noreferrer" className={styles.enquireLink} aria-label={`Enquire about ${item.title} on WhatsApp`}><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {visible.length === 0 && (
        <div className={styles.empty}>
          <h3>No journeys found for this search.</h3>
          <p>Try another destination or explore the full collection.</p>
          <button type="button" onClick={() => { setFilter("all"); setQuery(""); }}>Show all journeys <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      )}
    </>
  );
}
