import { useState } from "react";

const LINES = [
  "the universe says: text him the moment you see this 🌌",
  "this petal predicts sneak-attack kisses soon 😘",
  "you're about to have a very good day 💛",
  "someone built this whole page just for you 🫶",
  "gardening tip: you're the prettiest flower of all 🌷",
];

const FLOWERS = [
  { color: "#ff8aaa", center: "#ffd963" },
  { color: "#ffb84a", center: "#ffe1a6" },
  { color: "#c084fc", center: "#ffe388" },
  { color: "#f992aa", center: "#ffd963" },
  { color: "#7fd1b9", center: "#ffd963" },
];

function Flower({ color, center, bloomed, onClick }) {
  return (
    <svg
      viewBox="0 0 60 90"
      className={`flower ${bloomed ? "is-bloomed" : ""}`}
      style={{ "--petal": color, "--core": center }}
      onClick={onClick}
      role="button"
      aria-label="pick a flower"
    >
      <path d="M30 46 C30 60 26 64 28 76" className="flower-stem" />
      <path d="M30 54 q -11 -5 -13 5 q 9 6 13 -5" className="flower-leaf" />
      <path d="M30 62 q 11 -5 13 5 q -9 6 -13 -5" className="flower-leaf" />
      <g className="flower-head">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <ellipse
            key={r}
            cx="30"
            cy="26"
            rx="9"
            ry="5.5"
            className="flower-petal"
            transform={`rotate(${r} 30 34)`}
          />
        ))}
        <circle cx="30" cy="34" r="8" className="flower-core" />
      </g>
    </svg>
  );
}

export default function FlowerPicker() {
  const [picked, setPicked] = useState(null);

  return (
    <div className="flower-picker">
      <div className="flowerbed">
        {FLOWERS.map((f, i) => (
          <Flower
            key={i}
            {...f}
            bloomed={picked != null}
            onClick={() => setPicked(picked === i ? -1 : i)}
          />
        ))}
      </div>
      <p className={`flower-fortune ${picked != null && picked !== -1 ? "is-showing" : ""}`}>
        {picked != null && picked !== -1 ? LINES[picked] : "pick a flower — it knows things 🌸"}
      </p>
    </div>
  );
}