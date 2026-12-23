import { useEffect, useRef, type CSSProperties } from "react";
import { ObjectArt, type ObjectName } from "./objects";

/** Where each object sits, in percent of the intro: [phone x, phone y, desktop x, desktop y, tilt]. */
const PLACES: [ObjectName, number, number, number, number, number][] = [
  ["spring", 37, 0, 67, -4, -10],
  ["bubble", 76, 0, 85, -3, 6],
  ["plug", 57, 5, 73, 36, 8],
  ["cursor", 0, -40, 63, 63, -8],
  ["toggle", 0, -40, 45, 86, -7],
  ["chart", 0, -40, 71, 78, 10],
];

const STIFFNESS = 170;
const DAMPING = 11;
const SHY_RADIUS = 130;

type Body = { x: number; y: number; vx: number; vy: number; turn: number; spin: number };

/**
 * Objects around the intro. They lean away from the cursor, can be grabbed and
 * thrown, and always spring back home. The loop sleeps when nothing moves.
 */
export function FloatingObjects() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = root.current;
    const area = layer?.parentElement;
    if (!layer || !area) return;
    const items = [...layer.children] as HTMLElement[];
    const bodies: Body[] = items.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, turn: 0, spin: 0 }));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointer: { x: number; y: number } | null = null;
    let held: { index: number; dx: number; dy: number } | null = null;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
      last = now;
      let moving = held !== null;
      const box = layer.getBoundingClientRect();
      items.forEach((item, i) => {
        const body = bodies[i];
        let goalX = 0;
        let goalY = 0;
        if (held?.index === i && pointer) {
          const nextX = pointer.x - held.dx;
          const nextY = pointer.y - held.dy;
          // Smoothed, so letting go throws at the speed of the last few frames.
          body.vx += ((nextX - body.x) / dt - body.vx) * 0.4;
          body.vy += ((nextY - body.y) / dt - body.vy) * 0.4;
          body.x = nextX;
          body.y = nextY;
        } else {
          if (pointer && !held) {
            const dx = box.left + item.offsetLeft + item.offsetWidth / 2 - pointer.x;
            const dy = box.top + item.offsetTop + item.offsetHeight / 2 - pointer.y;
            const distance = Math.hypot(dx, dy) || 1;
            const push = Math.max(0, 1 - distance / SHY_RADIUS) * 26;
            goalX = (dx / distance) * push;
            goalY = (dy / distance) * push;
          }
          body.vx += ((goalX - body.x) * STIFFNESS - body.vx * DAMPING) * dt;
          body.vy += ((goalY - body.y) * STIFFNESS - body.vy * DAMPING) * dt;
          body.x += body.vx * dt;
          body.y += body.vy * dt;
        }
        body.spin += (body.vx * 0.9 - body.turn * 90 - body.spin * 7) * dt;
        body.turn += body.spin * dt;
        if (Math.abs(body.vx) + Math.abs(body.vy) + Math.abs(body.spin) > 0.6) moving = true;
        item.style.transform = `translate(${body.x}px, ${body.y}px) rotate(${body.turn}deg)`;
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const move = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (held || (!reduced.matches && event.pointerType === "mouse")) wake();
    };
    const down = (event: PointerEvent) => {
      const index = items.findIndex((item) => item.contains(event.target as Node));
      if (index < 0 || event.button !== 0) return;
      event.preventDefault();
      pointer = { x: event.clientX, y: event.clientY };
      held = {
        index,
        dx: event.clientX - bodies[index].x,
        dy: event.clientY - bodies[index].y,
      };
      items[index].setPointerCapture(event.pointerId);
      wake();
    };
    const up = (event: PointerEvent) => {
      if (!held) return;
      const body = bodies[held.index];
      const speed = Math.hypot(body.vx, body.vy);
      const limit = Math.min(1, 2600 / (speed || 1));
      body.vx *= limit;
      body.vy *= limit;
      if (reduced.matches) Object.assign(body, { x: 0, y: 0, vx: 0, vy: 0, turn: 0, spin: 0 });
      held = null;
      if (event.pointerType !== "mouse") pointer = null;
      wake();
    };
    const leave = () => {
      if (held) return;
      pointer = null;
      wake();
    };

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    layer.addEventListener("pointerdown", down);
    layer.addEventListener("pointerup", up);
    layer.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      layer.removeEventListener("pointerdown", down);
      layer.removeEventListener("pointerup", up);
      layer.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      {PLACES.map(([name, x, y, deskX, deskY, tilt], i) => (
        <div
          key={name}
          className={`floating pointer-events-auto absolute cursor-grab touch-pan-y select-none active:cursor-grabbing ${y < 0 ? "max-lg:hidden" : ""}`}
          style={
            {
              "--x": `${x}%`,
              "--y": `${y}%`,
              "--desk-x": `${deskX}%`,
              "--desk-y": `${deskY}%`,
            } as CSSProperties
          }
        >
          <div className="pop-in" style={{ animationDelay: `${450 + i * 90}ms` }}>
            <div className="bob" style={{ animationDelay: `${i * -1.3}s` }}>
              <div style={{ transform: `rotate(${tilt}deg)` }}>
                <ObjectArt name={name} className="w-[calc(var(--w)*0.62)] lg:w-(--w)" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
