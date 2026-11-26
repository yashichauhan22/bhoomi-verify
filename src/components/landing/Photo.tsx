import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { MEDIA, type MediaKey } from "./media";

type PhotoProps = {
  image: MediaKey;
  /** Tailwind aspect utility; every image is 4:3 natively and cropped with object-cover. */
  ratio?: string;
  /** Decorative images are hidden from assistive tech. */
  decorative?: boolean;
  /** Slow zoom on hover — on by default for cards, off for backgrounds. */
  zoom?: boolean;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  children?: ReactNode;
};

/** One image treatment for the whole site: fixed ratio, rounded, lazy-loaded, gentle hover zoom. */
export function Photo({
  image,
  ratio = "aspect-[4/3]",
  decorative = false,
  zoom = true,
  priority = false,
  className,
  imgClassName,
  children,
}: PhotoProps) {
  const { src, alt } = MEDIA[image];
  return (
    <div className={cn("relative overflow-hidden bg-secondary", ratio, className)}>
      <img
        src={src}
        alt={decorative ? "" : alt}
        aria-hidden={decorative || undefined}
        width={800}
        height={600}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={cn(
          "absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-out",
          zoom && "group-hover/photo:scale-[1.04]",
          imgClassName,
        )}
      />
      {children}
    </div>
  );
}
