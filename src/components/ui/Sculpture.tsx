import { cn } from "@/lib/utils";

/**
 * Procedural sculptural placeholder — no binary asset required.
 * Renders an abstract marble/bronze form. Replace with <SmartImage> once
 * real photographs are dropped into /public/images.
 */

const FORMS = [
  "M50 8c14 0 20 14 18 30-2 14 10 22 8 36-2 16-18 26-26 26S26 96 24 80c-2-16 8-24 6-40C28 22 36 8 50 8z",
  "M52 6c10 4 12 18 8 30s8 18 6 34c-2 18-16 28-22 28-8 0-22-12-22-30 0-14 10-18 12-32C48 26 40 8 52 6z",
  "M48 8c16 2 24 16 20 32-3 12 6 16 6 30 0 18-14 30-24 30-8 0-18-10-18-26 0-12 6-16 6-30C44 28 32 6 48 8z",
  "M50 6c12 2 14 16 14 30 0 12 8 16 8 32 0 18-16 28-24 28-7 0-20-10-20-28 0-14 8-18 8-32C44 22 38 4 50 6z",
];

const TONES = {
  marble: { a: "#f4efe4", b: "#cfc7b5", c: "#a59c87", shadow: "#6f6655" },
  stone: { a: "#d7d1c4", b: "#aaa291", c: "#857c69", shadow: "#544d3f" },
  bronze: { a: "#d8b483", b: "#9a7b4f", c: "#6f5634", shadow: "#3c2c16" },
  graphite: { a: "#3a352c", b: "#26221b", c: "#181510", shadow: "#000000" },
} as const;

export function Sculpture({
  tone = "marble",
  seed = 0,
  className,
  pedestal = true,
}: {
  tone?: keyof typeof TONES;
  seed?: number;
  className?: string;
  pedestal?: boolean;
}) {
  const t = TONES[tone];
  const path = FORMS[Math.abs(seed) % FORMS.length];
  const id = `g${tone}${seed}`;

  return (
    <div
      className={cn(
        "relative flex items-end justify-center overflow-hidden marble-dark",
        className,
      )}
    >
      {/* gallery light pool */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 45% at 50% 22%, rgba(201,168,106,0.16), transparent 70%)",
        }}
      />
      <svg
        viewBox="0 0 100 120"
        className="relative h-[88%] w-auto drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={t.a} />
            <stop offset="45%" stopColor={t.b} />
            <stop offset="100%" stopColor={t.c} />
          </linearGradient>
          <radialGradient id={`${id}-h`} cx="0.35" cy="0.25" r="0.7">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={path} fill={`url(#${id})`} />
        <path d={path} fill={`url(#${id}-h)`} />
        <path
          d={path}
          fill="none"
          stroke={t.shadow}
          strokeOpacity="0.25"
          strokeWidth="0.5"
        />
        {pedestal && (
          <g>
            <rect x="30" y="104" width="40" height="10" fill={t.shadow} fillOpacity="0.85" />
            <rect x="27" y="100" width="46" height="5" fill={t.c} />
          </g>
        )}
      </svg>
    </div>
  );
}
