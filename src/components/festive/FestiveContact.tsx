import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function festiveWhatsAppUrl(packageTitle?: string) {
  const message = packageTitle
    ? `Hello ExploreYatri! I am interested in ${packageTitle} from your Christmas & New Year collection. Please share available departure dates, the final itinerary and a quote.`
    : "Hello ExploreYatri! I would like to plan a Christmas or New Year trip. Please help me with available departures and a quote.";
  return `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export function FestiveContact({ packageTitle }: { packageTitle?: string }) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--primary)]">Plan with ExploreYatri</p>
      <h2 className="mt-3 text-2xl font-semibold text-[var(--text-primary)]">Your holiday starts here.</h2>
      <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
        Share your preferred dates and group size. Our team will confirm availability, stays and your personalized quote.
      </p>
      <a href={festiveWhatsAppUrl(packageTitle)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]">
        <MessageCircle size={18} aria-hidden="true" /> Enquire on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <div className="mt-5 grid gap-3 text-sm text-[var(--text-primary)]">
        <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 rounded-lg py-1 hover:text-[var(--primary)]">
          <Phone size={17} className="shrink-0 text-[var(--primary)]" aria-hidden="true" /> {siteConfig.phone}
        </a>
        <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 rounded-lg py-1 hover:text-[var(--primary)]">
          <Mail size={17} className="shrink-0 text-[var(--primary)]" aria-hidden="true" /><span className="break-all">{siteConfig.email}</span>
        </a>
      </div>
    </div>
  );
}
