import Image from "next/image";
import { cn } from "@/lib/utils";
import { Sculpture } from "./Sculpture";

/**
 * Renders an optimized local image when a path is provided, otherwise falls
 * back to a procedural sculptural placeholder — so the site is fully buildable
 * before real photography is added to /public/images.
 */
export function SmartImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  tone = "marble",
  seed = 0,
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "marble" | "stone" | "bronze" | "graphite";
  seed?: number;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-charcoal", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <Sculpture tone={tone} seed={seed} className="absolute inset-0" />
      )}
    </div>
  );
}
