import { Link } from "@/i18n/navigation";
import type { Artwork } from "@/lib/content";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/utils";

const tones = ["marble", "stone", "bronze", "graphite"] as const;

export function ArtworkCard({
  artwork,
  index = 0,
  className,
  priority = false,
}: {
  artwork: Artwork;
  index?: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/artworks/${artwork.slug}`}
      className={cn("group block", className)}
    >
      <figure className="relative aspect-[4/5] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
          <SmartImage
            src={artwork.cover}
            alt={artwork.title}
            tone={tones[index % tones.length]}
            seed={index + 1}
            priority={priority}
            sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 30vw"
            className="h-full w-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-90" />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
          <div>
            <h3 className="font-display text-2xl leading-tight text-stone">
              {artwork.title}
            </h3>
            {artwork.collection && (
              <p className="mt-1 text-xs tracking-widest text-bronze uppercase">
                {artwork.collection}
              </p>
            )}
          </div>
          {artwork.year && (
            <span className="shrink-0 text-sm text-warm">{artwork.year}</span>
          )}
        </figcaption>
      </figure>
    </Link>
  );
}
