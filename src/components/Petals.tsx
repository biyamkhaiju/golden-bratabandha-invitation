import { useEffect, useState } from "react";

type P = { left: number; size: number; dur: number; delay: number; drift: number; spin: number; hue: number };

export function Petals() {
  const [petals, setPetals] = useState<P[]>([]);
  useEffect(() => {
    setPetals(
      Array.from({ length: 28 }, () => ({
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        dur: 9 + Math.random() * 10,
        delay: -Math.random() * 18,
        drift: (Math.random() - 0.5) * 240,
        spin: 360 + Math.random() * 540,
        hue: Math.random() < 0.6 ? 0 : 1,
      })),
    );
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {petals.map((p, i) => (
        <svg
          key={i}
          className="petal"
          viewBox="0 0 20 20"
          width={p.size}
          height={p.size}
          style={{
            left: `${p.left}%`,
            ["--dur" as string]: `${p.dur}s`,
            ["--delay" as string]: `${p.delay}s`,
            ["--drift" as string]: `${p.drift}px`,
            ["--spin" as string]: `${p.spin}deg`,
          }}
        >
          <path
            d="M10 1C15 5 17 11 10 19C3 11 5 5 10 1Z"
            fill={p.hue ? "oklch(0.95 0.04 85)" : "oklch(0.55 0.2 25)"}
            opacity="0.9"
          />
        </svg>
      ))}
    </div>
  );
}
