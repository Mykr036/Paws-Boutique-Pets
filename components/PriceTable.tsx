import Reveal from "@/components/ui/Reveal";
import { ALL_SIZES, SIZE_GROUPS, formatCOP } from "@/lib/constants";

export default function PriceTable() {
  return (
    <section className="relative bg-cream pb-28 sm:pb-36">
      <div className="container-boutique">
        <Reveal>
          <div className="overflow-hidden rounded-[28px] bg-ink px-8 py-10 shadow-soft sm:px-12 sm:py-12">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-cream/15 pb-8 sm:flex-row sm:items-end">
              <div>
                <span className="font-body text-[11px] uppercase tracking-widest2 text-cream/55">
                  Guía de tallas y precios
                </span>
                <h3 className="mt-3 font-display text-2xl italic text-cream sm:text-3xl">
                  Una tarifa clara, talla por talla.
                </h3>
              </div>
              <div className="flex gap-6 font-body text-[11px] uppercase tracking-widest2 text-cream/60">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-sage" /> XS — M
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-rose" /> L — XXL
                </span>
              </div>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-0 sm:grid-cols-3 lg:grid-cols-6">
              {ALL_SIZES.map(({ size, price }) => {
                const isUpperTier = SIZE_GROUPS[1].sizes.includes(size);
                return (
                  <div
                    key={size}
                    className="flex items-center justify-between border-b border-cream/10 py-6 last:border-b-0 sm:flex-col sm:items-start sm:justify-start sm:gap-3 sm:border-b-0 sm:border-r sm:py-2 sm:pr-6 sm:last:border-r-0"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isUpperTier ? "bg-rose" : "bg-sage"
                        }`}
                      />
                      <span className="font-display text-xl text-cream">
                        {size}
                      </span>
                    </div>
                    <span className="font-body text-base text-cream/80 sm:text-lg">
                      {formatCOP(price)}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="mt-8 font-body text-[13px] leading-relaxed text-cream/55">
              ¿No conoces la talla de tu perro? Escríbenos por WhatsApp con el
              contorno de pecho y la longitud de espalda — te ayudamos a
              elegir sin compromiso.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
