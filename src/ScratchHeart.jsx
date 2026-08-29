import { useEffect, useRef, useState } from "react";
import { useHeartBursts } from "./Hearts";

const NOTE = "you're the reason the sun gets up ☀️";

export default function ScratchHeart({ note = NOTE }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sizeRef = useRef({ w: 0, h: 0 });
  const [revealed, setRevealed] = useState(false);
  const { addBurst, Hearts } = useHeartBursts();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = wrap.getBoundingClientRect();
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    sizeRef.current = { w, h, dpr };
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    paintWax(ctx, w, h);
  }, []);

  const paintWax = (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#ff9db4");
    g.addColorStop(1, "#f77fb0");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // embossed heart + sparkle pattern
    ctx.fillStyle = "rgba(255,255,255,0.32)";
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 1.2 + Math.random() * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.font = `bold ${Math.round(h * 0.3)}px system-ui`;
    ctx.textAlign = "center";
    ctx.fillText("♡", w / 2, h * 0.62);
  };

  const erode = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { w, h, dpr } = sizeRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * w;
    const y = ((e.clientY - rect.top) / rect.height) * h;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, Math.max(18, w / 6), 0, Math.PI * 2);
    ctx.fill();

    // sample progress
    const img = ctx.getImageData(0, 0, Math.round(w * dpr), Math.round(h * dpr));
    const step = 6 * dpr;
    let cleared = 0;
    let total = 0;
    for (let py = 0; py < img.height; py += step) {
      for (let px = 0; px < img.width; px += step) {
        total++;
        if (img.data[(py * img.width + px) * 4 + 3] < 20) cleared++;
      }
    }
    if (!revealed && cleared / total > 0.32) {
      setRevealed(true);
      setTimeout(() => addBurst(w / 2, h / 2), 60);
    }
  };

  const stop = (e) => {
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div
      className={`scratch-card ${revealed ? "is-revealed" : ""}`}
      ref={wrapRef}
      style={{ aspectRatio: "1 / 1" }}
    >
      <div className="scratch-msg">{note}</div>
      <canvas
        ref={canvasRef}
        className="scratch-canvas"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          erode(e);
        }}
        onPointerMove={(e) => {
          if (e.buttons > 0) erode(e);
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
      />
      <Hearts className="scratch-hearts" />
      {revealed && <span className="scratch-badge">scratched with love 💗</span>}
    </div>
  );
}