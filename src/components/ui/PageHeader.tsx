import type { ReactNode } from "react";
import { Container, Eyebrow } from "./primitives";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  intro,
  className,
  align = "start",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  align?: "start" | "center";
}) {
  return (
    <Container
      className={cn(
        "pt-36 md:pt-48",
        align === "center" && "text-center",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow className={align === "center" ? "justify-center" : undefined}>
          {eyebrow}
        </Eyebrow>
      )}
      <h1 className="font-display mt-5 text-balance text-[clamp(2.6rem,6vw,5.5rem)] leading-[1.02] text-stone">
        {title}
      </h1>
      {intro && (
        <p
          className={cn(
            "mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-warm",
            align === "center" && "mx-auto",
          )}
        >
          {intro}
        </p>
      )}
    </Container>
  );
}
