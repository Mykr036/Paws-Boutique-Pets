import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  className?: string;
  external?: boolean;
};

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 font-body text-[13px] font-medium uppercase tracking-[0.18em] transition-all duration-500 ease-premium";

const variants = {
  primary:
    "bg-cocoa text-cream shadow-card hover:shadow-soft hover:-translate-y-0.5 hover:bg-ink",
  secondary:
    "bg-transparent text-ink ring-1 ring-ink/30 hover:ring-ink hover:-translate-y-0.5",
  ghost:
    "bg-cream/90 text-ink ring-1 ring-sand hover:bg-paper hover:-translate-y-0.5",
};

export default function Button({
  href,
  children,
  variant = "primary",
  icon,
  className,
  external,
}: ButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="transition-transform duration-500 ease-premium group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, variants[variant], className)}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {content}
    </Link>
  );
}
