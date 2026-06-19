import Reveal from "@/components/ui/Reveal";
import PhotoFrame from "@/components/ui/PhotoFrame";
import SectionHeading from "@/components/ui/SectionHeading";

const ITEMS: { ratio: string; variant: 1 | 2 | 3 | 4 | 5; caption: string }[] = [
  { ratio: "aspect-[3/4]", variant: 2, caption: "Detalle de tela y costuras" },
  { ratio: "aspect-square", variant: 4, caption: "Perro en movimiento, día de partido" },
  { ratio: "aspect-[4/5]", variant: 3, caption: "Etiqueta interior con isotipo PAWS" },
  { ratio: "aspect-[3/4]", variant: 5, caption: "Empaque de boutique" },
  { ratio: "aspect-square", variant: 1, caption: "Camiseta en exhibición" },
  { ratio: "aspect-[4/5]", variant: 2, caption: "Retrato de cliente PAWS" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="relative bg-cream py-28 sm:py-36">
      <div className="container-boutique">
        <SectionHeading
          eyebrow="Galería"
          title="Cada detalle, en grande."
          description="Fotografía editorial de la colección — reemplaza estos espacios con tu producción oficial cuando esté lista."
        />

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {ITEMS.map((item, i) => (
            <Reveal key={item.caption} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
              <div
                className={`group relative overflow-hidden rounded-[20px] shadow-card ${item.ratio}`}
              >
                <div className="absolute inset-0 transition-transform duration-700 ease-premium group-hover:scale-[1.06]">
                  <PhotoFrame
                    variant={item.variant}
                    alt={item.caption}
                    caption={item.caption}
                    className="h-full w-full"
                  />
                </div>
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <p className="p-5 font-body text-[11px] uppercase tracking-widest2 text-cream">
                    {item.caption}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
