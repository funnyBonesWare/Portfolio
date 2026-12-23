import type { Body, Engine } from "matter-js";
import { useEffect, useRef, useState } from "react";
import { ObjectArt, OBJECTS, type ObjectName } from "./objects";
import { secondaryButton } from "./ui";

const SHAPES: ObjectName[] = [
  "spring",
  "plug",
  "toggle",
  "bubble",
  "braces",
  "chart",
  "spark",
  "cursor",
];
const LABELS = [
  ["React", "#1f3dff", "#ffffff"],
  ["TypeScript", "#0e0f12", "#ffffff"],
  ["AI agents", "#ffc400", "#0e0f12"],
  ["WebSockets", "#ffb8ce", "#0e0f12"],
  ["Accessibility", "#12b76a", "#0e0f12"],
  ["System design", "#ff5a36", "#0e0f12"],
  ["Performance", "#f4f5f7", "#0e0f12"],
] as const;

/** Objects and skills that fall into a heap when you reach them, and can be thrown about. */
export function ObjectPile() {
  const box = useRef<HTMLDivElement>(null);
  const shake = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    let cancelled = false;
    let stop = () => {};

    async function start(stage: HTMLDivElement) {
      const Matter = (await import("matter-js")).default;
      if (cancelled) return;
      const { Bodies, Body, Composite, Constraint, Engine, Sleeping } = Matter;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const engine: Engine = Engine.create({ enableSleeping: true });
      const items = [...stage.querySelectorAll<HTMLElement>("[data-item]")];
      const sizes = items.map((item) => ({ w: item.offsetWidth, h: item.offsetHeight }));
      let width = stage.clientWidth;
      const height = stage.clientHeight;

      const bodies: Body[] = items.map((item, i) => {
        const { w, h } = sizes[i];
        const x = w / 2 + Math.random() * Math.max(1, width - w);
        const y = -80 - i * 75;
        const options = { restitution: 0.45, friction: 0.35, angle: Math.random() - 0.5 };
        if (item.dataset.item === "round") return Bodies.circle(x, y, w / 2, options);
        const radius = item.dataset.item === "pill" ? h / 2 - 1 : 16;
        return Bodies.rectangle(x, y, w, h, { ...options, chamfer: { radius } });
      });

      const wall = { isStatic: true, friction: 0.6 };
      let walls: Body[] = [];
      const build = () => {
        Composite.remove(engine.world, walls);
        walls = [
          Bodies.rectangle(width / 2, height + 100, width + 800, 200, wall),
          Bodies.rectangle(-100, 0, 200, 6000, wall),
          Bodies.rectangle(width + 100, 0, 200, 6000, wall),
        ];
        Composite.add(engine.world, walls);
      };
      build();
      Composite.add(engine.world, bodies);

      const paint = () =>
        bodies.forEach((body, i) => {
          const { w, h } = sizes[i];
          items[i].style.transform =
            `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
        });

      if (reduced) for (let i = 0; i < 900; i++) Engine.update(engine, 1000 / 60);
      paint();
      setReady(true);
      if (reduced) return;

      let frame = 0;
      let last = performance.now();
      let debt = 0;
      const loop = (now: number) => {
        debt = Math.min(debt + now - last, 50);
        last = now;
        // Fixed steps, so the pile behaves the same on every screen refresh rate.
        for (; debt >= 1000 / 120; debt -= 1000 / 120) Engine.update(engine, 1000 / 120);
        paint();
        frame = requestAnimationFrame(loop);
      };
      const watcher = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        last = performance.now();
        if (entry.isIntersecting) frame = requestAnimationFrame(loop);
      });
      watcher.observe(stage);

      let grip: ReturnType<typeof Constraint.create> | null = null;
      const at = (event: PointerEvent) => {
        const rect = stage.getBoundingClientRect();
        return { x: event.clientX - rect.left, y: event.clientY - rect.top };
      };
      const down = (event: PointerEvent) => {
        const index = items.findIndex((item) => item.contains(event.target as Node));
        if (index < 0 || event.button !== 0 || grip) return;
        event.preventDefault();
        const point = at(event);
        const body = bodies[index];
        bodies.forEach((other) => Sleeping.set(other, false));
        grip = Constraint.create({
          pointA: point,
          bodyB: body,
          pointB: { x: point.x - body.position.x, y: point.y - body.position.y },
          stiffness: 0.12,
          damping: 0.1,
          length: 0,
        });
        Composite.add(engine.world, grip);
        items[index].setPointerCapture(event.pointerId);
      };
      const move = (event: PointerEvent) => {
        if (grip) grip.pointA = at(event);
      };
      const up = () => {
        if (grip) Composite.remove(engine.world, grip);
        grip = null;
      };
      stage.addEventListener("pointerdown", down);
      stage.addEventListener("pointermove", move);
      stage.addEventListener("pointerup", up);
      stage.addEventListener("pointercancel", up);

      shake.current = () =>
        bodies.forEach((body) => {
          Sleeping.set(body, false);
          Body.setVelocity(body, { x: (Math.random() - 0.5) * 16, y: -9 - Math.random() * 9 });
          Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08);
        });

      const resize = new ResizeObserver(() => {
        if (stage.clientWidth === width) return;
        width = stage.clientWidth;
        build();
        bodies.forEach((body, i) => {
          Sleeping.set(body, false);
          const x = Math.min(width - sizes[i].w / 2, body.position.x);
          Body.setPosition(body, { x, y: body.position.y });
        });
      });
      resize.observe(stage);

      stop = () => {
        cancelAnimationFrame(frame);
        watcher.disconnect();
        resize.disconnect();
        stage.removeEventListener("pointerdown", down);
        stage.removeEventListener("pointermove", move);
        stage.removeEventListener("pointerup", up);
        stage.removeEventListener("pointercancel", up);
        Engine.clear(engine);
      };
    }

    // The physics code is only downloaded once someone scrolls down here.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        void start(element);
      },
      { threshold: 0.35 },
    );
    near.observe(element);
    return () => {
      cancelled = true;
      near.disconnect();
      stop();
    };
  }, []);

  return (
    <div className="mt-14">
      <div
        ref={box}
        aria-hidden="true"
        className={`relative h-[24rem] overflow-x-clip border-b-4 border-foreground ${ready ? "" : "invisible"}`}
      >
        {SHAPES.map((name) => (
          <div
            key={name}
            data-item={OBJECTS[name].round ? "round" : "box"}
            className="absolute left-0 top-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
          >
            <ObjectArt name={name} className="w-[calc(var(--w)*0.75)] sm:w-[calc(var(--w)*1.15)]" />
          </div>
        ))}
        {LABELS.map(([label, background, color]) => (
          <div
            key={label}
            data-item="pill"
            className="absolute left-0 top-0 cursor-grab touch-pan-y select-none whitespace-nowrap rounded-full px-5 py-2.5 text-lg font-bold tracking-[-0.02em] active:cursor-grabbing sm:px-7 sm:py-3.5 sm:text-2xl"
            style={{ background, color }}
          >
            {label}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 motion-reduce:hidden">
        <button type="button" onClick={() => shake.current()} className={secondaryButton}>
          Shake it
        </button>
        <p className="text-base text-muted-foreground">Or grab something and throw it.</p>
      </div>
    </div>
  );
}
