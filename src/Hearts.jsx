import { useRef, useState } from "react";

const EMOJI = ["💗", "🩷", "💜", "💖"];

export function useHeartBursts(removeMs = 1300) {
  const [bursts, setBursts] = useState([]);
  const id = useRef(0);

  const addBurst = (x, y, spread = 0) => {
    const ids = [];
    for (let i = 0; i < 4; i++) {
      const n = (id.current += 1);
      ids.push(n);
      setBursts((b) => [
        ...b.slice(-14),
        {
          id: n,
          x: x + (Math.random() - 0.5) * (spread * 2) * (i + 1),
          y: y + (Math.random() - 0.5) * 14,
        },
      ]);
      setTimeout(() => setBursts((b) => b.filter((p) => p.id !== n)), removeMs);
    }
  };

  const Hearts = ({ className = "" }) => (
    <div className={`heart-bursts ${className}`} aria-hidden="true">
      {bursts.map((p) => (
        <span key={p.id} className="burst-heart" style={{ left: p.x, top: p.y }}>
          {EMOJI[Math.floor(Math.random() * EMOJI.length)]}
        </span>
      ))}
    </div>
  );

  return { addBurst, Hearts };
}