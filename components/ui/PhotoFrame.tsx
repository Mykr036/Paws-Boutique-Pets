import Image from "next/image";
import { cn } from "@/lib/utils";

type PhotoFrameProps = {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  variant?: 1 | 2 | 3 | 4 | 5;
  caption?: string;
};

const GRADIENTS: Record<number, string> = {
  1: "linear-gradient(135deg, #604238 0%, #92766D 48%, #C5B09E 100%)",
  2: "linear-gradient(150deg, #593527 0%, #604238 55%, #CA908C 100%)",
  3: "linear-gradient(160deg, #92766D 0%, #959983 55%, #C5B09E 100%)",
  4: "linear-gradient(140deg, #C5B09E 0%, #92766D 60%, #593527 100%)",
  5: "linear-gradient(160deg, #959983 0%, #604238 60%, #CA908C 100%)",
};

/**
 * Renders a real photograph when `src` is supplied. Until final product
 * photography is ready, falls back to an on-brand placeholder (gradient +
 * grain + watermark) instead of a broken image or a grey box — so the
 * layout, crop and rhythm can be reviewed before assets land.
 */
export default function PhotoFrame({
  src,
  alt,
  className,
  priority,
  sizes = "100vw",
  variant = 1,
  caption,
}: PhotoFrameProps) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-end overflow-hidden bg-grain",
        className
      )}
      style={{ backgroundImage: GRADIENTS[variant] }}
      role="img"
      aria-label={alt}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/10" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.16]">
        <Image
          src="/logo/isotipo_t.png"
          alt=""
          width={260}
          height={160}
          className="w-2/5 max-w-[220px] object-contain"
        />
      </div>
      <p className="relative z-10 p-5 font-body text-[11px] uppercase tracking-widest2 text-cream/80">
        {caption ?? alt}
      </p>
    </div>
  );
}
