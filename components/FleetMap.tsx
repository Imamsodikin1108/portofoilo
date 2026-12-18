"use client";

import { useEffect, useRef } from "react";

/**
 * Animasi "fleet map" ala RCS: grid node, blok rak, workstation,
 * dan robot yang bergerak di jalur grid. Murni dekoratif.
 */

type Bot = {
  id: number;
  x: number; // posisi grid (kolom)
  y: number; // posisi grid (baris)
  tx: number;
  ty: number;
  t: number; // progres 0..1 menuju target
  dx: number;
  dy: number;
  speed: number;
  color: string;
  kind: "amr" | "q1p" | "fork";
  /** arah hadap (radian); sprite menghadap ke kiri saat angle = 0 */
  angle: number;
  trail: { x: number; y: number }[];
};

const GAP = 30;

/** Sprite tampak atas (depan robot menghadap kiri). */
const SPRITES = {
  amr: "/fleet/amr-orange.png",
  amrRed: "/fleet/amr-red.png",
  q1p: "/fleet/q1p.png",
  fork: "/fleet/forklift.png",
} as const;
type SpriteKey = keyof typeof SPRITES;

function loadSprites(onLoad: () => void) {
  const out = {} as Record<SpriteKey, HTMLImageElement>;
  (Object.keys(SPRITES) as SpriteKey[]).forEach((k) => {
    const img = new Image();
    img.src = SPRITES[k];
    img.onload = onLoad;
    out[k] = img;
  });
  return out;
}

const ready = (img: HTMLImageElement) => img.complete && img.naturalWidth > 0;

export default function FleetMap() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let bots: Bot[] = [];
    let rackRows: number[] = [];
    let raf = 0;
    let bg: HTMLCanvasElement | null = null;
    let last = performance.now();
    const sprites = loadSprites(() => {
      if (reduced) draw(0);
    });

    const isRack = (cx: number, cy: number) =>
      rackRows.includes(cy) && cx > 3 && cx < cols - 4 && cx % 6 !== 0;

    const canWalk = (cx: number, cy: number) =>
      cx >= 1 && cy >= 1 && cx < cols - 1 && cy < rows - 1 && !isRack(cx, cy);

    const laneH = (cy: number) => (cy % 2 === 0 ? 1 : -1);
    const laneV = (cx: number) => (cx % 2 === 0 ? 1 : -1);
    const oneWay = (cx: number, cy: number, dx: number, dy: number) =>
      dx !== 0 ? dx === laneH(cy) : dy === laneV(cx);

    const pickDir = (b: Bot) => {
      const lane = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ].filter(([dx, dy]) => oneWay(b.x, b.y, dx, dy) && canWalk(b.x + dx, b.y + dy));
      if (lane.length) {
        const straight = lane.find(([dx, dy]) => dx === b.dx && dy === b.dy);
        if (straight && Math.random() < 0.75) return straight;
        return lane[Math.floor(Math.random() * lane.length)];
      }
      const dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ].filter(([dx, dy]) => canWalk(b.x + dx, b.y + dy) && !(dx === -b.dx && dy === -b.dy && (b.dx || b.dy)));
      if (!dirs.length) return [-b.dx, -b.dy];
      const straight = dirs.find(([dx, dy]) => dx === b.dx && dy === b.dy);
      if (straight && Math.random() < 0.75) return straight;
      return dirs[Math.floor(Math.random() * dirs.length)];
    };

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      rackRows = [];
      for (let r = 3; r < rows - 2; r += 3) rackRows.push(r);

      const palette = ["#f97316", "#f97316", "#22d3ee", "#8b5cf6"];
      const count = Math.max(6, Math.min(16, Math.floor((cols * rows) / 90)));
      bots = Array.from({ length: count }, (_, i) => {
        let x = 1;
        let y = 1;
        for (let k = 0; k < 50; k++) {
          x = 1 + Math.floor(Math.random() * (cols - 2));
          y = 1 + Math.floor(Math.random() * (rows - 2));
          if (canWalk(x, y)) break;
        }
        const b: Bot = {
          id: 1141 + i,
          x,
          y,
          tx: x,
          ty: y,
          t: 1,
          dx: 0,
          dy: 0,
          speed: 1.2 + Math.random() * 1.2,
          kind: i % 5 === 4 ? "fork" : i % 5 === 2 ? "q1p" : "amr",
          angle: 0,
          color: i % 5 === 4 ? "#facc15" : i % 5 === 2 ? "#f97316" : i % 4 === 3 ? "#ef4444" : palette[i % palette.length],
          trail: [],
        };
        return b;
      });
      bg = buildBg(dpr);
    };

    /** Latar peta ala RCS (node, lane berpanah, storage point) — digambar sekali. */
    const buildBg = (dpr: number) => {
      const c = document.createElement("canvas");
      c.width = w * dpr;
      c.height = h * dpr;
      const g = c.getContext("2d");
      if (!g) return null;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);

      const arrow = (x: number, y: number, dx: number, dy: number) => {
        g.beginPath();
        g.moveTo(x + dx * 3, y + dy * 3);
        g.lineTo(x - dx * 2 - dy * 2.5, y - dy * 2 + dx * 2.5);
        g.lineTo(x - dx * 2 + dy * 2.5, y - dy * 2 - dx * 2.5);
        g.closePath();
        g.fill();
      };

      // lane
      g.strokeStyle = "rgba(120,140,180,0.38)";
      g.fillStyle = "rgba(140,160,200,0.55)";
      g.lineWidth = 1.2;
      for (let r = 1; r < rows - 1; r++) {
        for (let cc = 1; cc < cols - 1; cc++) {
          const px = cc * GAP;
          const py = r * GAP;
          if (cc + 1 < cols - 1 && (canWalk(cc, r) || isRack(cc, r)) && (canWalk(cc + 1, r) || isRack(cc + 1, r))) {
            g.beginPath();
            g.moveTo(px, py);
            g.lineTo(px + GAP, py);
            g.stroke();
            arrow(px + GAP / 2, py, laneH(r), 0);
          }
          if (r + 1 < rows - 1 && canWalk(cc, r) && canWalk(cc, r + 1)) {
            g.beginPath();
            g.moveTo(px, py);
            g.lineTo(px, py + GAP);
            g.stroke();
            arrow(px, py + GAP / 2, 0, laneV(cc));
          }
        }
      }

      // node & storage point
      for (let r = 1; r < rows - 1; r++) {
        for (let cc = 1; cc < cols - 1; cc++) {
          const px = cc * GAP;
          const py = r * GAP;
          if (isRack(cc, r)) {
            g.fillStyle = "rgba(99,102,241,0.28)";
            g.strokeStyle = "rgba(129,140,248,0.9)";
            g.lineWidth = 1.2;
            g.fillRect(px - 5.5, py - 5.5, 11, 11);
            g.strokeRect(px - 5.5, py - 5.5, 11, 11);
            g.strokeStyle = "rgba(199,210,254,0.85)";
            g.lineWidth = 1;
            g.strokeRect(px - 2.5, py - 3.5, 5, 7);
          } else if (canWalk(cc, r)) {
            g.fillStyle = "rgba(34,211,238,0.9)";
            g.beginPath();
            g.arc(px, py, 2.4, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = "#ffffff";
            g.beginPath();
            g.arc(px, py, 1, 0, Math.PI * 2);
            g.fill();
          }
        }
      }

      // workstation di sisi kanan
      g.font = "600 12px ui-monospace, monospace";
      g.textAlign = "right";
      rackRows.forEach((r, i) => {
        if (i >= 5) return;
        const py = r * GAP;
        g.fillStyle = "rgba(74,222,128,0.85)";
        g.fillRect((cols - 2) * GAP - 5, py - 5, 10, 10);
        g.fillText(`WS${i + 1}`, (cols - 2) * GAP - 12, py + 4);
      });
      return c;
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);

      if (bg) ctx.drawImage(bg, 0, 0, w, h);

      // robot
      for (const b of bots) {
        if (!reduced) b.t += (dt / 1000) * b.speed;
        if (b.t >= 1) {
          b.x = b.tx;
          b.y = b.ty;
          const [dx, dy] = pickDir(b);
          b.dx = dx;
          b.dy = dy;
          b.tx = b.x + dx;
          b.ty = b.y + dy;
          b.t = 0;
        }
        if (b.dx || b.dy) {
          const target = Math.atan2(b.dy, b.dx) + Math.PI;
          let diff = target - b.angle;
          diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          b.angle += reduced ? diff : diff * Math.min(1, dt * 0.014);
        }
        const px = (b.x + (b.tx - b.x) * b.t) * GAP;
        const py = (b.y + (b.ty - b.y) * b.t) * GAP;

        b.trail.push({ x: px, y: py });
        if (b.trail.length > 28) b.trail.shift();

        ctx.lineWidth = 2;
        for (let i = 1; i < b.trail.length; i++) {
          ctx.strokeStyle = hexA(b.color, (i / b.trail.length) * 0.35);
          ctx.beginPath();
          ctx.moveTo(b.trail[i - 1].x, b.trail[i - 1].y);
          ctx.lineTo(b.trail[i].x, b.trail[i].y);
          ctx.stroke();
        }

        const img = sprites[b.kind === "amr" && b.color === "#ef4444" ? "amrRed" : b.kind];
        // bayangan lembut di lantai
        ctx.fillStyle = "rgba(0,0,0,0.25)";
        ctx.beginPath();
        ctx.ellipse(px, py + 3, 17, 11, 0, 0, Math.PI * 2);
        ctx.fill();

        if (ready(img)) {
          const [dw, dh] = b.kind === "q1p" ? [58, 41] : b.kind === "fork" ? [46, 46] : [32, 32];
          ctx.save();
          ctx.translate(px, py);
          // sprite AMR menghadap kanan; Q1P dan forklift menghadap kiri
          ctx.rotate(b.kind === "amr" ? b.angle + Math.PI : b.angle);
          ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
          ctx.restore();
        } else {
          ctx.fillStyle = b.color;
          roundRect(ctx, px - 7, py - 7, 14, 14, 3);
          ctx.fill();
        }

        ctx.fillStyle = "rgba(14,20,40,0.85)";
        roundRect(ctx, px - 16, py - 24, 32, 13, 3);
        ctx.fill();
        ctx.fillStyle = "#e6eaf5";
        ctx.textAlign = "center";
        ctx.font = "600 9px ui-monospace, monospace";
        ctx.fillText(String(b.id), px, py - 14.5);
      }
    };

    const loop = (now: number) => {
      const dt = Math.max(0, Math.min(now - last, 50));
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };

    setup();
    if (reduced) draw(0);
    else raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      setup();
      if (reduced) draw(0);
    });
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
