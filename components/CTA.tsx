import { MessageCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import PhotoFrame from "@/components/ui/PhotoFrame";
import Button from "@/components/ui/Button";
import SealBadge from "@/components/ui/SealBadge";
import { buildWhatsAppLink } from "@/lib/constants";

export default function CTA() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden py-28">
      <PhotoFrame
        variant={5}
        alt="Perro PAWS Boutique Pet listo para vestir su camiseta"
        caption="Fotografía de cierre — llamado a la acción"
        className="absolute inset-0 -z-10 h-full w-full"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 via-ink/35 to-ink/75" />

      <div className="container-boutique relative z-10 flex flex-col items-center text-center">
        <Reveal>
          <SealBadge size={120} />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 max-w-2xl font-display text-4xl italic leading-[1.1] text-cream sm:text-5xl lg:text-6xl">
            ¿Listo para vestir a tu peludo?
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-5 max-w-md font-body text-[15px] text-cream/85 sm:text-base">
            Cuéntanos la talla de tu perro y coordinamos tu pedido en minutos,
            directo por WhatsApp.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <Button
            href={buildWhatsAppLink()}
            external
            icon={<MessageCircle size={15} strokeWidth={1.5} />}
            className="mt-9"
          >
            Escríbenos por WhatsApp
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
