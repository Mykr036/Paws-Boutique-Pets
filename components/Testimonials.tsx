"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;

  const go = (dir: 1 | -1) => {
    setIndex((prev) => (prev + dir + total) % total);
  };

  const current = TESTIMONIALS[index];

  return (
    <section id="testimonios" className="relative overflow-hidden bg-ink py-28 sm:py-36">
      <div className="container-boutique">
        <SectionHeading
          eyebrow="Testimonios"
          title={<span className="text-cream">Lo que dicen quienes ya vistieron a su peludo.</span>}
          align="center"
          className="mx-auto [&_.eyebrow]:text-cream/55"
        />

        <div className="relative mx-auto mt-16 max-w-2xl">
          <Quote
            size={56}
            strokeWidth={1}
            className="mx-auto text-cream/15"
          />

          <div className="relative mt-4 min-h-[220px] sm:min-h-[180px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <p className="font-display text-xl italic leading-relaxed text-cream sm:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div className="mt-6 flex justify-center gap-1">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-rose text-rose"
                    />
                  ))}
                </div>
                <p className="mt-4 font-body text-sm text-cream/70">
                  <span className="text-cream">{current.name}</span> ·{" "}
                  {current.pet}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              aria-label="Testimonio anterior"
              onClick={() => go(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-cream/25 text-cream transition-colors hover:bg-cream/10"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  aria-label={`Ir al testimonio ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-400",
                    i === index ? "w-6 bg-cream" : "w-1.5 bg-cream/30"
                  )}
                />
              ))}
            </div>

            <button
              aria-label="Siguiente testimonio"
              onClick={() => go(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-cream/25 text-cream transition-colors hover:bg-cream/10"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
