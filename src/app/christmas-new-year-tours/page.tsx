import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, CalendarDays, Compass, Mountain, Sparkles } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { PageSeo } from "@/components/seo/PageSeo";
import { FestiveContact, festiveWhatsAppUrl } from "@/components/festive/FestiveContact";
import { FestiveListing } from "@/components/festive/FestiveListing";
import { festivePackages, festiveDepartureNote } from "@/data/festive-packages";
import { festiveMedia } from "@/data/festive-media";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/festive/festive.module.css";

export const metadata: Metadata = pageMetadata("/christmas-new-year-tours");

export default function FestiveToursPage() {
  const packages = festivePackages.map(({ slug, title, shortTitle, region, duration, summary, image, imageAlt, highlights, departures }) => ({
    slug, title, shortTitle, region, duration, summary, image, imageAlt, highlights, departures,
  }));

  return (
    <>
      <main className={styles.page}>
        <PageSeo path="/christmas-new-year-tours" type="CollectionPage" items={festivePackages.map(item => ({ name: item.title, path: `/christmas-new-year-tours/${item.slug}` }))} />
        <section className={styles.hero}>
          <Container>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}><Sparkles size={15} aria-hidden="true" /> A season for something special</p>
                <h1>Christmas &amp;<br />New Year <span className="hero-gradient-text">Tour.</span></h1>
                <p className={styles.heroText}>Trade the ordinary for mountain mornings, desert evenings and a new year full of stories. Find your festive escape with ExploreYatri.</p>
                <div className={styles.heroActions}>
                  <a href="#festive-collection" className={styles.primaryButton}>Explore the collection <ArrowDown size={17} aria-hidden="true" /></a>
                  <a href={festiveWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={styles.textButton}>Plan my holiday <ArrowUpRight size={17} aria-hidden="true" /></a>
                </div>
                <div className={styles.heroFacts}>
                  <span><Compass size={17} aria-hidden="true" /><strong>{festivePackages.length}</strong> curated journeys</span>
                  <span><Mountain size={17} aria-hidden="true" /> Mountains to the desert</span>
                </div>
              </div>
              <div className={styles.heroVisual}>
                <div className={styles.heroMainImage}>
                  <Image src={festiveMedia.hero.src} alt={festiveMedia.hero.alt} fill preload sizes="(max-width: 767px) 100vw, 50vw" className={styles.coverImage} />
                  <span className={styles.heroImageShade} />
                  <div className={styles.heroImageCaption}><span>Less routine. More adventure.</span><strong>Make the last trip<br />of the year count.</strong></div>
                </div>
                <div className={styles.seasonBadge}><CalendarDays size={20} aria-hidden="true" /><span>Holiday collection<strong>Christmas ’26 · New Year ’27</strong></span></div>
                <div className={styles.heroSmallImage}><Image src={festiveMedia.jaisalmer.src} alt={festiveMedia.jaisalmer.alt} fill sizes="(max-width: 767px) 140px, 180px" className={styles.coverImage} /><span>Or follow the golden sands.</span></div>
              </div>
            </div>
          </Container>
        </section>

        <section id="festive-collection" className={styles.collection} aria-labelledby="collection-heading">
          <Container>
            <div className={styles.sectionHeading}>
              <div><p className={styles.eyebrow}>Good company. Great places.</p><h2 id="collection-heading">Where will you celebrate?</h2></div>
              <p>Snow trails, valley stays and desert nights.<br />Choose a journey that feels like you.</p>
            </div>
            <div className={styles.calendarNote}><CalendarDays size={19} aria-hidden="true" /><p>{festiveDepartureNote} Package durations cover the core stay; full departure and return dates include overnight travel.</p></div>
            <FestiveListing packages={packages} />
          </Container>
        </section>

        <section className={styles.contactSection} aria-labelledby="holiday-help-heading">
          <Container>
            <div className={styles.contactGrid}>
              <div className={styles.contactCopy}><p className={styles.eyebrow}>A little help with your next escape</p><h2 id="holiday-help-heading">You bring the people.<br /><span className="hero-gradient-text">We’ll help plan the journey.</span></h2><p>Travelling with friends, family or your own group? Tell us where you want to go and we’ll help find the right winter itinerary, departure and stay.</p><span className={styles.quoteNote}>Indicative prices are per person, excluding 5% GST. Ask ExploreYatri for your final quote.</span></div>
              <FestiveContact />
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
