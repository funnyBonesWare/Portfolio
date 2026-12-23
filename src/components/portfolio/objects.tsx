import type { CSSProperties, ReactNode } from "react";

const INK = "#0e0f12";
const COBALT = "#1f3dff";
const YELLOW = "#ffc400";
const PINK = "#ffb8ce";
const GREEN = "#12b76a";
const ORANGE = "#ff5a36";

export type ObjectName =
  | "spring"
  | "toggle"
  | "plug"
  | "bubble"
  | "cursor"
  | "chart"
  | "braces"
  | "spark";

type Shape = { width: number; height: number; round?: boolean; art: ReactNode };

/** Each one stands for something in the work: motion, UI, charging, agents, data, code. */
export const OBJECTS: Record<ObjectName, Shape> = {
  spring: {
    width: 84,
    height: 104,
    art: (
      <>
        <rect width="84" height="104" rx="20" fill={PINK} />
        <path
          d="M42 14v8c26 0 26 12 0 12s-26 12 0 12 26 12 0 12-26 12 0 12 26 12 0 12v8"
          fill="none"
          stroke={INK}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  toggle: {
    width: 124,
    height: 68,
    art: (
      <>
        <rect width="124" height="68" rx="34" fill={COBALT} />
        <circle className="toggle-knob" cx="90" cy="34" r="25" fill="#fff" />
      </>
    ),
  },
  plug: {
    width: 96,
    height: 96,
    round: true,
    art: (
      <>
        <circle cx="48" cy="48" r="48" fill={GREEN} />
        <path d="M54 14 25 54h19l-4 28 31-42H51z" fill="#fff" />
      </>
    ),
  },
  bubble: {
    width: 116,
    height: 88,
    art: (
      <>
        <path
          d="M22 0h72a22 22 0 0 1 22 22v26a22 22 0 0 1-22 22H50L28 88V70h-6A22 22 0 0 1 0 48V22A22 22 0 0 1 22 0z"
          fill={YELLOW}
        />
        <g fill={INK}>
          <circle className="typing" cx="34" cy="35" r="8" />
          <circle className="typing" cx="58" cy="35" r="8" />
          <circle className="typing" cx="82" cy="35" r="8" />
        </g>
      </>
    ),
  },
  cursor: {
    width: 72,
    height: 84,
    art: (
      <path
        d="M8 5 65 50 40 53 54 77 42 83 28 58 10 74z"
        fill={INK}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
    ),
  },
  chart: {
    width: 96,
    height: 96,
    art: (
      <>
        <rect width="96" height="96" rx="20" fill={INK} />
        <rect className="bar" x="18" y="48" width="14" height="30" rx="3" fill={PINK} />
        <rect className="bar" x="41" y="20" width="14" height="58" rx="3" fill={YELLOW} />
        <rect className="bar" x="64" y="36" width="14" height="42" rx="3" fill="#fff" />
      </>
    ),
  },
  braces: {
    width: 100,
    height: 100,
    round: true,
    art: (
      <>
        <circle cx="50" cy="50" r="50" fill={ORANGE} />
        <path
          d="M41 26c-12 0-3 21-15 24 12 3 3 24 15 24M59 26c12 0 3 21 15 24-12 3-3 24-15 24"
          fill="none"
          stroke="#fff"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </>
    ),
  },
  spark: {
    width: 88,
    height: 88,
    round: true,
    art: (
      <path
        d="M44 6v76M6 44h76M17 17l54 54M71 17 17 71"
        stroke={COBALT}
        strokeWidth="14"
        strokeLinecap="round"
      />
    ),
  },
};

/** Decoration only, so hidden from assistive technology. */
export function ObjectArt({ name, className }: { name: ObjectName; className?: string }) {
  const { width, height, art } = OBJECTS[name];
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      style={{ "--w": `${width}px` } as CSSProperties}
      className={`object-${name} block overflow-visible ${className ?? ""}`}
    >
      {art}
    </svg>
  );
}
