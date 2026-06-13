"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Play, Pause } from "@/components/ui/icons";

function fmt(s: number) {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export function AudioPlayer({ src }: { src?: string }) {
  const t = useTranslations("common");
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);

  if (!src) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-warm/15 bg-charcoal px-6 py-8 text-sm uppercase tracking-widest text-warm">
        {t("comingSoon")}
      </div>
    );
  }

  function toggle() {
    const a = ref.current;
    if (!a) return;
    if (a.paused) {
      a.play();
      setPlaying(true);
    } else {
      a.pause();
      setPlaying(false);
    }
  }

  function seek(e: React.ChangeEvent<HTMLInputElement>) {
    const a = ref.current;
    if (!a) return;
    a.currentTime = Number(e.target.value);
    setTime(a.currentTime);
  }

  return (
    <div className="rounded-2xl border border-warm/15 bg-charcoal p-5">
      <audio
        ref={ref}
        src={src}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onEnded={() => setPlaying(false)}
        preload="metadata"
      />
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={t(playing ? "listen" : "listen")}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-colors hover:bg-stone"
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
        <div className="flex-1">
          <input
            type="range"
            min={0}
            max={dur || 0}
            value={time}
            onChange={seek}
            className="w-full accent-bronze"
            aria-label="seek"
          />
          <div className="mt-1 flex justify-between text-xs text-warm">
            <span>{fmt(time)}</span>
            <span>{fmt(dur)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
