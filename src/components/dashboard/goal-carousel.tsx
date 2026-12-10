"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GoalHero } from "@/components/dashboard/goal-hero";
import { IconChevronRight } from "@/components/icons";
import type { Goal } from "@/lib/types";

const AUTOPLAY_MS = 6000;

type Props = {
  goals: Goal[];
  initialGoalId: string | null;
  onActiveChange?: (goal: Goal) => void;
};

export function GoalCarousel({ goals, initialGoalId, onActiveChange }: Props) {
  const count = goals.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(() => {
    const found = goals.findIndex((goal) => goal.id === initialGoalId);
    return found >= 0 ? found : 0;
  });
  const [hovering, setHovering] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const goTo = useCallback(
    (raw: number, behavior: ScrollBehavior = "smooth") => {
      const track = trackRef.current;
      if (!track || count === 0) return;

      const next = ((raw % count) + count) % count;
      track.scrollTo({ left: next * track.clientWidth, behavior });
      setIndex(next);
    },
    [count],
  );

  // geser otomatis
  useEffect(() => {
    if (count < 2 || hovering || tabHidden) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const current = Math.round(track.scrollLeft / (track.clientWidth || 1));
      goTo(current + 1);
    }, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [count, hovering, tabHidden, goTo]);

  // jaga index tetap sinkron saat user menggeser manual
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = track.clientWidth || 1;
        setIndex(Math.round(track.scrollLeft / width));
      });
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // hentikan animasi saat tab tidak terlihat
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // setelah resize, posisi slide harus tetap pas
  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      if (track) track.scrollLeft = index * track.clientWidth;
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [index]);

  // laporkan slide yang sedang tampil ke parent
  useEffect(() => {
    const goal = goals[index];
    if (goal) onActiveChange?.(goal);
  }, [index, goals, onActiveChange]);

  if (count === 0) return null;

  return (
    <div>
      <div
        ref={trackRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Target tabungan"
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
        onPointerDown={() => setHovering(true)}
        onPointerUp={() => setHovering(false)}
        onPointerCancel={() => setHovering(false)}
      >
        {goals.map((goal, position) => (
          <div
            key={goal.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${position + 1} dari ${count}: ${goal.title}`}
            className="w-full shrink-0 snap-center"
          >
            <GoalHero goal={goal} />
          </div>
        ))}
      </div>

      {count > 1 ? (
        <div className="mt-3 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Target sebelumnya"
            className="grid size-8 place-items-center rounded-full border border-grape/10 bg-white text-grape-ink shadow-soft transition hover:bg-lavender"
          >
            <IconChevronRight className="size-4 rotate-180" />
          </button>

          <div className="flex items-center gap-1.5" role="group" aria-label="Pilih slide target">
            {goals.map((goal, position) => (
              <button
                key={goal.id}
                type="button"
                onClick={() => goTo(position)}
                aria-label={`Tampilkan target ${goal.title}`}
                aria-current={position === index ? "true" : undefined}
                className={`h-2 rounded-pill transition-all ${
                  position === index ? "w-6 bg-grape" : "w-2 bg-lilac/70 hover:bg-lilac"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Target berikutnya"
            className="grid size-8 place-items-center rounded-full border border-grape/10 bg-white text-grape-ink shadow-soft transition hover:bg-lavender"
          >
            <IconChevronRight className="size-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
