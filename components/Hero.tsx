"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import PhotoFrame from "@/components/ui/PhotoFrame";
import SealBadge from "@/components/ui/SealBadge";
import ScrollIndicator from "@/components/ScrollIndicator";
import Button from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/constants";

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: imgRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      className="relative flex h-[100svh] min-h-[640px] w-full items-center overflow-hidden bg-ink"
    >
      <div ref={imgRef} className="absolute inset-0 -top-[8%] h-[116%] w-full will-change-transform">
        <PhotoFrame
          variant={1}
          priority
          alt="Perro vistiendo la camiseta de la Selección Colombia PAWS Boutique Pet"
          caption="Fotografía hero — perro con camiseta Selección Colombia (reemplazar con fotografía de producción)"
          className="absolute inset-0 h-full w-full"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-ink/25 via-ink/45 to-ink/85" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

      <div className="container-boutique relative z-10 flex w-full flex-col items-center pt-24 text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-[11px] uppercase tracking-widest2 text-cream/75 sm:text-xs"
        >
          PAWS Boutique Pet — Edición Tricolor
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-4xl font-display text-[2.6rem] italic leading-[1.08] text-cream sm:text-6xl lg:text-[5rem]"
        >
          Tu mejor amigo también
          <br className="hidden sm:block" /> merece vestir la pasión.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 max-w-md font-body text-[15px] leading-relaxed text-cream/85 sm:text-base"
        >
          Camisetas premium de la Selección Colombia para perros. Tela
          transpirable, calce anatómico y acabados de boutique.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button
            href={buildWhatsAppLink()}
            external
            icon={<MessageCircle size={15} strokeWidth={1.5} />}
          >
            Comprar por WhatsApp
          </Button>
          <Button
            href="#coleccion"
            variant="secondary"
            icon={<ArrowRight size={15} strokeWidth={1.5} />}
            className="!text-cream !ring-cream/40 hover:!ring-cream"
          >
            Ver catálogo
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="absolute right-6 top-24 hidden sm:right-10 sm:block lg:top-28"
      >
        <SealBadge size={132} />
      </motion.div>

      <ScrollIndicator />
    </section>
  );
}
