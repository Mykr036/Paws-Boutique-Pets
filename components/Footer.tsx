import Image from "next/image";
import Link from "next/link";
import { Instagram, MessageCircle, MapPin } from "lucide-react";
import {
  BRAND,
  CONTACT,
  NAV_LINKS,
  buildWhatsAppLink,
} from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ink pt-20">
      <div className="container-boutique grid grid-cols-1 gap-12 border-b border-cream/10 pb-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="relative block h-10 w-[140px]">
            <Image
              src="/logo/LOGO_BEIGEI_t.png"
              alt={BRAND.full}
              fill
              className="object-contain object-left"
            />
          </span>
          <p className="mt-5 max-w-[240px] font-body text-sm leading-relaxed text-cream/55">
            Ropa premium para perros, hecha con amor desde Rionegro,
            Antioquia.
          </p>
        </div>

        <div>
          <p className="font-body text-[11px] uppercase tracking-widest2 text-cream/40">
            Explorar
          </p>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-body text-sm text-cream/70 transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-body text-[11px] uppercase tracking-widest2 text-cream/40">
            Contacto
          </p>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-body text-sm text-cream/70 transition-colors hover:text-cream"
              >
                <MessageCircle size={15} strokeWidth={1.5} />
                +57 322 570 3048
              </a>
            </li>
            <li>
              <a
                href={CONTACT.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-body text-sm text-cream/70 transition-colors hover:text-cream"
              >
                <Instagram size={15} strokeWidth={1.5} />
                {CONTACT.instagram.handle}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-body text-[11px] uppercase tracking-widest2 text-cream/40">
            Ubicación
          </p>
          <p className="mt-5 flex items-start gap-2.5 font-body text-sm leading-relaxed text-cream/70">
            <MapPin size={15} strokeWidth={1.5} className="mt-0.5 shrink-0" />
            {CONTACT.location.city}, {CONTACT.location.region}
            <br />
            {CONTACT.location.coverage}
          </p>
        </div>
      </div>

      <div className="container-boutique flex flex-col items-center justify-between gap-3 py-7 sm:flex-row">
        <p className="font-body text-[12px] text-cream/40">
          © {year} {BRAND.full}. Todos los derechos reservados.
        </p>
        <p className="font-body text-[12px] text-cream/40">
          Diseñado con cariño en el Oriente Antioqueño.
        </p>
      </div>
    </footer>
  );
}
