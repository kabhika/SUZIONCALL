import type { Metadata } from "next";
import Image from "next/image";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ProductGallery } from "@/components/ProductGallery";
import { siteConfig } from "@/site.config";
import { EmergencyCTAGroup } from "@/components/EmergencyCTAGroup";
import { HowItWorks } from "@/components/HowItWorks";
import { AudienceBands } from "@/components/AudienceBands";
import { CableTypesGrid } from "@/components/CableTypesGrid";
import { DeliveryTiers } from "@/components/DeliveryTiers";
import { ServiceCoverage } from "@/components/ServiceCoverage";
import { TrustStrip } from "@/components/TrustStrip";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FleetCTA } from "@/components/FleetCTA";
import { BookingForm } from "@/components/BookingForm";
import { JsonLd } from "@/components/JsonLd";
import { ScrollRevealObserver } from "@/components/ScrollRevealObserver";

export const metadata: Metadata = {
  description:
    "Suzi cable and trailer electrical failure? We deliver the replacement to your breakdown location across Sydney. Call or book online now.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Emergency Suzi cable and trailer electrical delivery",
    provider: {
      "@type": "AutomotiveBusiness",
      name: siteConfig.brand.name,
      telephone: siteConfig.contact.phoneE164,
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: siteConfig.contact.phoneE164,
        },
        {
          "@type": "ContactPoint",
          telephone: siteConfig.contact.phoneSecondaryE164,
        },
      ],
    },
    areaServed: siteConfig.hub.areaServed,
    description:
      "On-demand delivery of replacement Suzi cables, EBS coils, and trailer electrical connectors to breakdown locations and depots across Sydney.",
  };

  return (
    <div>
      <JsonLd data={serviceJsonLd} />
      <ScrollRevealObserver />

      <section className="relative border-b border-border-subtle bg-[#07111e]">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07111e] xl:aspect-[2.15/1]">
          <Image
            src="/hero-twilight-highway.png"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-contain object-center xl:object-cover xl:object-[center_56%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#07111e]/25 via-[#07111e]/20 to-[#07111e]/75"
          />
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 py-12 text-center sm:px-6 lg:absolute lg:inset-0 lg:justify-center lg:py-0">
          <span className="rounded-full border border-white/20 bg-[#081321]/45 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/90 shadow-lg sm:text-sm">
            24/7 Emergency Suzi Cable Delivery | Sydney-Wide
          </span>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-7xl">
            Suzi Cable Down? We Deliver the Fix to You.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-xl sm:leading-8">
            Grounded trailer, trailer lights out, or EBS coil fault. We deliver the right replacement cable or connector to your breakdown location, with optional professional installation.
          </p>
          <EmergencyCTAGroup className="mt-8 w-full justify-center sm:w-auto" />
          <p className="mt-5 max-w-2xl text-sm text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            For trucks, fleets, caravans, camper trailers, and horse floats. Call and we will confirm the connection before dispatch.
          </p>
          <a
            href="#cable-gallery"
            className="mt-5 inline-flex min-h-11 items-center font-semibold text-white underline decoration-accent underline-offset-4 transition hover:text-accent"
          >
            Explore cables and connections
          </a>
        </div>
      </section>

      <section data-scroll-reveal data-scroll-stagger aria-labelledby="cable-range-heading" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">The right connection, delivered</p>
          <h2 id="cable-range-heading" className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
            Explore our cable range
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-foreground-muted">
            Browse common cable and connector types. We confirm the correct fit for your truck and trailer before dispatch.
          </p>
        </div>
        <HeroCarousel />
      </section>

      <div data-scroll-reveal>
        <HowItWorks />
      </div>
      <div data-scroll-reveal>
        <ProductGallery />
      </div>
      <div data-scroll-reveal>
        <AudienceBands />
      </div>
      <div data-scroll-reveal>
        <CableTypesGrid />
      </div>
      <div data-scroll-reveal>
        <DeliveryTiers />
      </div>
      <div data-scroll-reveal>
        <TrustStrip />
      </div>
      <div data-scroll-reveal>
        <ServiceCoverage />
      </div>
      <div data-scroll-reveal>
        <FleetCTA />
      </div>

      <section data-scroll-reveal aria-labelledby="booking-heading" className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <h2 id="booking-heading" className="text-2xl font-bold text-foreground sm:text-3xl">
          Request a Callback
        </h2>
        <p className="mt-2 text-foreground-muted">
          Tell us where you are and what has failed. We call you back to confirm details and
          dispatch the right cable.
        </p>
        <div className="mt-8">
          <BookingForm />
        </div>
      </section>

      <div data-scroll-reveal>
        <FAQAccordion />
      </div>
    </div>
  );
}

