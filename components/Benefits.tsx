import { Sparkles, HeartHandshake, Droplets, Ruler, Truck, type LucideIcon } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { BENEFITS } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = {
  Sparkles,
  HeartHandshake,
  Droplets,
  Ruler,
  Truck,
};

export default function Benefits() {
  return (
    <section className="relative bg-paper py-28 sm:py-32">
      <div className="container-boutique">
        <SectionHeading
          eyebrow="Por qué PAWS"
          title="Calidad que se siente, no solo se ve."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid grid-cols-2 gap-y-14 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
          {BENEFITS.map((b, i) => {
            const Icon = ICONS[b.icon];
            return (
              <Reveal key={b.title} delay={i * 0.07} className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream ring-1 ring-sand">
                  <Icon size={22} strokeWidth={1.3} className="text-cocoa" />
                </div>
                <h3 className="mt-5 font-display text-lg text-ink">{b.title}</h3>
                <p className="mt-2 max-w-[180px] font-body text-[13px] leading-relaxed text-taupe">
                  {b.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
