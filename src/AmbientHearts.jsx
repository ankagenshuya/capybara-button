import { useMemo } from "react";

const EMOJI = ["💗", "🩷", "💜", "💖", "🩵"];

export default function AmbientHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 16 }, () => ({
        left: Math.random() * 100,
        size: 14 + Math.random() * 22,
        delay: -Math.random() * 12,
        dur: 9 + Math.random() * 7,
        op: 0.1 + Math.random() * 0.16,
        char: EMOJI[Math.floor(Math.random() * EMOJI.length)],
      })),
    []
  );

  return (
    <div className="ambient" aria-hidden="true">
      {hearts.map((h, i) => (
        <span
          key={i}
          className="ambient-heart"
          style={
            {
              "--left": `${h.left}%`,
              fontSize: `${h.size}px`,
              animationDelay: `${h.delay}s`,
              animationDuration: `${h.dur}s`,
              opacity: h.op,
            }
          }
        >
          {h.char}
        </span>
      ))}
    </div>
  );
}