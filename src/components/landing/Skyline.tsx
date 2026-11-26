import { useId, type CSSProperties } from "react";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

type Building = { x: number; w: number; h: number; top: "flat" | "tank" | "mast" };

const W = 1440;
const H = 280;

/** Deterministic pseudo-random so server and client render identical skylines. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function makeLayer(
  seed: number,
  minW: number,
  maxW: number,
  minH: number,
  maxH: number,
  gap: number,
) {
  const r = rng(seed);
  const out: Building[] = [];
  let x = -20;
  while (x < W) {
    const w = Math.round(minW + r() * (maxW - minW));
    const h = Math.round(minH + r() * (maxH - minH));
    const t = r();
    out.push({ x, w, h, top: t > 0.82 ? "mast" : t > 0.62 ? "tank" : "flat" });
    x += w + Math.round(r() * gap);
  }
  return out;
}

const FAR = makeLayer(3, 44, 84, 70, 150, 10);
const MID = makeLayer(11, 52, 96, 90, 190, 6);
const NEAR = makeLayer(21, 60, 110, 70, 150, 4);

type Tone = "light" | "dark";

const TONES: Record<Tone, { far: string; mid: string; near: string; accent: string; win: string }> =
  {
    light: {
      far: "fill-sage-soft",
      mid: "fill-sage/30",
      near: "fill-primary/20",
      accent: "fill-terracotta/30",
      win: "fill-paper",
    },
    dark: {
      far: "fill-forest-line/25",
      mid: "fill-forest-line/45",
      near: "fill-primary/70",
      accent: "fill-terracotta/70",
      win: "fill-on-forest-muted",
    },
  };

function Layer({
  items,
  fill,
  accent,
  windows,
  delay,
  indexOffset = 0,
}: {
  items: Building[];
  fill: string;
  accent?: string;
  windows?: string;
  delay: number;
  indexOffset?: number;
}) {
  return (
    <g style={{ "--layer-delay": `${delay}ms` } as CSSProperties}>
      {items.map((b, i) => {
        const y = H - b.h;
        const isAccent = accent && (i + indexOffset) % 7 === 3;
        return (
          <g key={b.x} className="rise" style={{ "--i": i } as CSSProperties}>
            <rect x={b.x} y={y} width={b.w} height={b.h} className={isAccent ? accent : fill} />
            {b.top === "tank" ? (
              <rect x={b.x + b.w * 0.3} y={y - 10} width={b.w * 0.4} height={10} className={fill} />
            ) : null}
            {b.top === "mast" ? (
              <rect x={b.x + b.w / 2 - 1.5} y={y - 26} width={3} height={26} className={fill} />
            ) : null}
            {windows ? (
              <rect x={b.x} y={y} width={b.w} height={b.h} fill={windows} opacity={0.55} />
            ) : null}
          </g>
        );
      })}
    </g>
  );
}

type SkylineProps = {
  tone?: Tone;
  className?: string;
  /** Wait until scrolled into view before the buildings rise (use when not above the fold). */
  gated?: boolean;
  /** Elements receive `--sy` parallax when an ancestor is wired with useScrollVar. */
  parallax?: boolean;
};

/** Decorative three-layer city skyline built from tokens, so it follows the palette. */
export function Skyline({
  tone = "light",
  className,
  gated = false,
  parallax = false,
}: SkylineProps) {
  const id = useId().replace(/:/g, "");
  const [ref, inView] = useInView<SVGSVGElement>({ threshold: 0.2 });
  const t = TONES[tone];

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      focusable="false"
      className={cn(
        "block w-full",
        gated && "skyline-gated",
        gated && inView && "is-live",
        className,
      )}
    >
      <defs>
        <pattern id={`win-${id}`} width="14" height="16" patternUnits="userSpaceOnUse">
          <rect x="3" y="4" width="7" height="8" rx="1" className={t.win} />
        </pattern>
      </defs>
      <g className={parallax ? "parallax" : undefined} style={{ "--speed": 0.1 } as CSSProperties}>
        <Layer items={FAR} fill={t.far} delay={0} />
      </g>
      <g className={parallax ? "parallax" : undefined} style={{ "--speed": 0.06 } as CSSProperties}>
        <Layer items={MID} fill={t.mid} delay={180} />
      </g>
      <g
        className={parallax ? "parallax" : undefined}
        style={{ "--speed": 0.025 } as CSSProperties}
      >
        <Layer
          items={NEAR}
          fill={t.near}
          accent={t.accent}
          windows={`url(#win-${id})`}
          delay={360}
          indexOffset={2}
        />
      </g>
    </svg>
  );
}
