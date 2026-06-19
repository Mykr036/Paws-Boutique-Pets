"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Instagram, MessageCircle } from "lucide-react";
import { NAV_LINKS, CONTACT, buildWhatsAppLink } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium",
          scrolled || open
            ? "glass shadow-[0_1px_0_0_rgba(89,53,39,0.08)]"
            : "bg-transparent"
        )}
      >
        <nav className="container-boutique flex h-20 items-center justify-between lg:h-24">
          <Link href="#top" className="relative z-10 flex items-center gap-3">
            <span className="relative block h-9 w-[120px] sm:h-10 sm:w-[136px]">
              <Image
                src="/logo/LOGO_BEIGEI_t.png"
                alt="PAWS Boutique Pet"
                fill
                className={cn(
                  "object-contain object-left transition-opacity duration-500",
                  scrolled || open ? "opacity-0" : "opacity-100"
                )}
                priority
              />
              <Image
                src="/logo/LOGO_CAFE_t.png"
                alt="PAWS Boutique Pet"
                fill
                className={cn(
                  "object-contain object-left transition-opacity duration-500",
                  scrolled || open ? "opacity-100" : "opacity-0"
                )}
                priority
              />
            </span>
          </Link>

          <ul className="hidden items-center gap-10 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "font-body text-[12.5px] uppercase tracking-widest2 transition-colors duration-300",
                    scrolled
                      ? "text-ink/75 hover:text-ink"
                      : "text-cream/85 hover:text-cream"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={CONTACT.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de PAWS Boutique Pet"
              className={cn(
                "transition-colors duration-300",
                scrolled ? "text-ink/70 hover:text-ink" : "text-cream/80 hover:text-cream"
              )}
            >
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-body text-[12px] uppercase tracking-widest2 transition-all duration-300",
                scrolled
                  ? "bg-cocoa text-cream hover:bg-ink"
                  : "bg-cream/15 text-cream ring-1 ring-cream/40 hover:bg-cream/25"
              )}
            >
              <MessageCircle size={15} strokeWidth={1.5} />
              WhatsApp
            </a>
          </div>

          <button
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden",
              scrolled || open ? "text-ink" : "text-cream"
            )}
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </nav>
      </header>

      {/* Rendered as a sibling of <header>, never inside it: the header can
         gain `backdrop-filter` (via the `glass` class) which would otherwise
         create a new containing block and break this panel's full-viewport
         `fixed inset-0` sizing. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-cream px-6 pb-10 pt-28 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                  className="border-b border-ink/10 py-4"
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl text-ink"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex items-center gap-4">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-cocoa px-6 py-4 font-body text-[12px] uppercase tracking-widest2 text-cream"
              >
                <MessageCircle size={16} strokeWidth={1.5} />
                Escríbenos
              </a>
              <a
                href={CONTACT.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-[52px] w-[52px] items-center justify-center rounded-full ring-1 ring-ink/20 text-ink"
              >
                <Instagram size={18} strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
