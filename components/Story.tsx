import Reveal from "@/components/ui/Reveal";
import PhotoFrame from "@/components/ui/PhotoFrame";

export default function Story() {
  return (
    <section id="historia" className="relative bg-cream py-28 sm:py-36">
      <div className="container-boutique grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:col-start-1">
          <Reveal>
            <span className="eyebrow">Nuestra historia</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[2.3rem] italic leading-[1.12] text-ink sm:text-5xl">
              Hechos con amor para quienes los aman.
            </h2>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 space-y-5 font-body text-[15px] leading-relaxed text-ink/80 sm:text-base">
              <p>
                PAWS Boutique Pet nace en Rionegro, Antioquia, con una
                convicción simple: las mascotas que llenan nuestra vida de
                alegría merecen prendas tan bien hechas como las nuestras.
                Ninguna tela genérica, ningún corte improvisado.
              </p>
              <p>
                Cada pieza se diseña pensando primero en el bienestar del
                animal —su movimiento, su temperatura, su comodidad— y luego
                en el detalle estético que la convierte en una prenda de
                boutique, no en un disfraz.
              </p>
              <p>
                Esta colección nace para acompañar a la Tricolor: una
                camiseta para que tu perro celebre cada partido con la misma
                pasión que tú.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-sand pt-8">
              <div>
                <p className="font-display text-3xl text-ink">100%</p>
                <p className="mt-1 font-body text-[11px] uppercase tracking-widest2 text-taupe">
                  Diseño propio
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-ink">2024</p>
                <p className="mt-1 font-body text-[11px] uppercase tracking-widest2 text-taupe">
                  Origen Rionegro
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-ink">+5</p>
                <p className="mt-1 font-body text-[11px] uppercase tracking-widest2 text-taupe">
                  Municipios atendidos
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1} className="relative">
            <PhotoFrame
              variant={3}
              alt="Detalle de confección de la camiseta PAWS Boutique Pet"
              caption="Fotografía de marca — taller y detalle de confección"
              className="aspect-[4/5] w-full rounded-[28px] shadow-soft sm:aspect-[16/11] lg:aspect-[4/5]"
            />
            <div className="absolute -bottom-8 -left-6 hidden rounded-2xl bg-paper px-7 py-5 shadow-card ring-1 ring-sand/70 sm:block">
              <p className="font-display text-xl italic text-ink">
                &ldquo;Detalle de boutique, calidez de hogar.&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
