"use client";

import { useMemo, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import PhotoFrame from "@/components/ui/PhotoFrame";
import Button from "@/components/ui/Button";
import {
  ALL_SIZES,
  PRODUCT,
  buildWhatsAppLink,
  formatCOP,
  type Size,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Products() {
  const [selected, setSelected] = useState<Size>("M");

  const price = useMemo(
    () => ALL_SIZES.find((s) => s.size === selected)?.price ?? 0,
    [selected]
  );

  const message = `Hola, quiero información sobre las camisetas para perros. Me interesa la talla ${selected} (${formatCOP(
    price
  )}).`;

  return (
    <section id="coleccion" className="relative bg-cream py-28 sm:py-36">
      <div className="container-boutique">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <span className="eyebrow">Colección cápsula</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 font-display text-[2.4rem] leading-[1.08] text-ink sm:text-5xl">
                Edición Selección Colombia
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <p className="max-w-xs font-body text-sm leading-relaxed text-taupe">
              Una sola pieza, perfeccionada. Disponible en seis tallas, de XS
              a XXL.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-10 overflow-hidden rounded-[32px] bg-paper shadow-soft ring-1 ring-sand/60 lg:grid-cols-2 lg:gap-0">
          <Reveal className="relative">
            <PhotoFrame
              variant={2}
              alt="Camiseta Selección Colombia para perros — PAWS Boutique Pet"
              caption="Fotografía de producto — Camiseta Selección Colombia"
              className="aspect-[4/5] h-full w-full lg:aspect-auto lg:min-h-[560px]"
            />
            <span className="absolute left-6 top-6 rounded-full bg-cream/90 px-4 py-2 font-body text-[10px] uppercase tracking-widest2 text-ink shadow-card">
              Edición Tricolor
            </span>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <span className="eyebrow">{PRODUCT.shortName}</span>
            <h3 className="mt-3 font-display text-3xl text-ink sm:text-[2.2rem]">
              {PRODUCT.name}
            </h3>
            <p className="mt-5 font-body text-[15px] leading-relaxed text-ink/75">
              {PRODUCT.description}
            </p>

            <ul className="mt-7 space-y-2.5">
              {PRODUCT.details.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2.5 font-body text-sm text-ink/70"
                >
                  <Check
                    size={15}
                    strokeWidth={1.75}
                    className="mt-0.5 shrink-0 text-sage"
                  />
                  {d}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <p className="font-body text-[11px] uppercase tracking-widest2 text-taupe">
                Elige la talla
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {ALL_SIZES.map(({ size }) => (
                  <button
                    key={size}
                    onClick={() => setSelected(size)}
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-full font-body text-[13px] transition-all duration-300 ease-premium",
                      selected === size
                        ? "bg-cocoa text-cream shadow-card"
                        : "bg-cream text-ink/70 ring-1 ring-sand hover:ring-cocoa hover:text-ink"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-sand pt-6">
              <div>
                <p className="font-body text-[11px] uppercase tracking-widest2 text-taupe">
                  Precio talla {selected}
                </p>
                <p className="mt-1 font-display text-3xl text-ink">
                  {formatCOP(price)}
                </p>
              </div>
              <Button
                href={buildWhatsAppLink(undefined, message)}
                external
                icon={<MessageCircle size={15} strokeWidth={1.5} />}
              >
                Comprar
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
