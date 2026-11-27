import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import { telHref, whatsappHref } from "@/lib/utils";

const navLinks = [
  { href: "/fleets", label: "Fleet & Commercial" },
  { href: "/caravan", label: "Caravan & RV" },
  { href: "/transition-adapters", label: "Transition Adapters" },
  { href: "/areas", label: "Coverage" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-[#07111e]/35 px-3 py-2 backdrop-blur-xl sm:px-6 sm:py-3">
      <div className="liquid-glass-nav mx-auto max-w-6xl rounded-[1.65rem] p-2 sm:rounded-full sm:px-3 sm:py-2">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <Link href="/" className="liquid-glass-brand flex shrink-0 items-center rounded-full px-2.5 py-1.5 sm:px-3">
            {/* White wordmark; the tinted glass keeps it clear against any page. */}
            <Image
              src={siteConfig.brand.assets.logoDarkBg600}
              alt={siteConfig.brand.name}
              width={600}
              height={140}
              priority
              className="h-7 w-auto sm:h-9"
            />
          </Link>

          <nav aria-label="Primary" className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="liquid-glass-link inline-flex min-h-11 items-center rounded-full px-2.5 text-xs font-semibold text-foreground-muted sm:px-3 sm:text-[13px]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <a
              href={whatsappHref(
                siteConfig.contact.primaryPhone.e164,
                siteConfig.whatsappMessageTemplate(siteConfig.brand.name)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-whatsapp tap-target inline-flex items-center justify-center rounded-full px-3.5 text-sm font-semibold text-foreground"
            >
              WhatsApp
            </a>
            <a
              href={telHref(siteConfig.contact.primaryPhone.e164)}
              className="liquid-glass-call tap-target inline-flex items-center justify-center rounded-full px-4 text-sm font-bold text-accent-foreground"
            >
              Call {siteConfig.contact.primaryPhone.display}
            </a>
            <a
              href={telHref(siteConfig.contact.secondaryPhone.e164)}
              className="hidden min-h-11 items-center text-[10px] font-semibold leading-tight text-foreground-muted transition hover:text-foreground sm:inline-flex lg:hidden xl:inline-flex"
              aria-label={`Secondary phone ${siteConfig.contact.secondaryPhone.display}`}
            >
              Secondary: {siteConfig.contact.secondaryPhone.display}
            </a>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1 sm:hidden">
            <a
              href={telHref(siteConfig.contact.primaryPhone.e164)}
              className="liquid-glass-call tap-target inline-flex items-center justify-center rounded-full px-3 text-xs font-bold text-accent-foreground"
            >
              Call {siteConfig.contact.primaryPhone.display}
            </a>
            <a
              href={telHref(siteConfig.contact.secondaryPhone.e164)}
              className="inline-flex min-h-7 items-center pr-1 text-[10px] font-semibold leading-tight text-foreground-muted"
              aria-label={`Secondary phone ${siteConfig.contact.secondaryPhone.display}`}
            >
              Secondary: {siteConfig.contact.secondaryPhone.display}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

