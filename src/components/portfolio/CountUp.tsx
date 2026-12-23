import { useEffect, useRef } from "react";

const DURATION = 1100;

/** Counts the number inside `value` ("20+", "1M+") up from zero the first time it is seen. */
export function CountUp({ value }: { value: string }) {
  const element = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = element.current;
    const match = value.match(/^(\d+)(.*)$/);
    if (!target || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // "1M+" would only have one step, so it counts through the thousands first.
    const millions = match[2].startsWith("M");
    const end = Number(match[1]) * (millions ? 1000 : 1);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / DURATION);
          const count = Math.round(end * (1 - (1 - progress) ** 4));
          target.textContent =
            progress === 1 ? value : millions ? `${count}K` : `${count}${match[2]}`;
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      target.textContent = value;
    };
  }, [value]);

  return <span ref={element}>{value}</span>;
}
