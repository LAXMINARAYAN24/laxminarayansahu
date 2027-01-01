import { useEffect, useRef } from "react";

// Project a trefoil knot and shade its cross sections from back to front.
const tau = Math.PI * 2;
function draw(ctx: CanvasRenderingContext2D, phase: number, offsetX: number, offsetY: number) {
  const s = phase,
    tilt = 0.42 + 0.24 * Math.sin(s * 0.87) + offsetY,
    spin = s * 0.27 + offsetX - 0.35;
  const ca = Math.cos(tilt),
    sa = Math.sin(tilt),
    cb = Math.cos(spin),
    sb = Math.sin(spin);
  const list = [];
  for (let i = 0; i < 288; i++) {
    const t = (i * tau) / 288,
      r = 181 + 66 * Math.cos(3 * t + s * 0.23);
    const x = r * Math.cos(2 * t),
      y = r * Math.sin(2 * t),
      z = 93 * Math.sin(3 * t + s * 0.23);
    const yy = y * ca - z * sa,
      zz = y * sa + z * ca;
    list.push({
      a: 0,
      x: 360 + x * cb - yy * sb,
      y: 360 + x * sb + yy * cb,
      z: zz,
      r: 61 + 8 * Math.sin(3 * t + s) + zz * 0.052,
      t,
      i,
    });
  }
  ctx.clearRect(0, 0, 720, 720);
  for (const p of list) {
    const next = list[(p.i + 1) % 288];
    p.a = Math.atan2(next.y - p.y, next.x - p.x);
  }
  list.sort((a, b) => a.z - b.z);
  for (const p of list) {
    const angle = p.a + Math.PI / 2,
      dx = Math.cos(angle) * p.r,
      dy = Math.sin(angle) * p.r;
    const h = 224 + 44 * Math.sin(p.t * 2 + s * 0.6) + 18 * Math.cos(p.t * 3);
    const light = Math.min(1, Math.max(0, (p.z + 175) / 350));
    const g = ctx.createLinearGradient(p.x - dx, p.y - dy, p.x + dx, p.y + dy);
    const tint = (shift: number, l: number) =>
      "hsl(" + (h + shift) + " 92% " + l * (0.52 + 0.5 * light) + "%)";
    const ridge = 0.29 + 0.16 * Math.sin(angle * 2 + s);
    g.addColorStop(0, tint(-20, 94));
    g.addColorStop(0.035, tint(14, 54));
    g.addColorStop(0.1, tint(30, 29));
    g.addColorStop(ridge, tint(-17, 85));
    g.addColorStop(ridge + 0.045, tint(-24, 98));
    g.addColorStop(0.52, tint(6, 61));
    g.addColorStop(0.72, tint(28, 23));
    g.addColorStop(0.88, tint(30, 54));
    g.addColorStop(0.97, tint(-29, 86));
    g.addColorStop(1, tint(-10, 99));
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.r, 23 + 9 * Math.cos(p.t * 3), angle, 0, tau);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(218,248,255," + (0.12 + 0.29 * light) + ")";
    ctx.stroke();
  }
}

export function AuroraKnot({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motion = useRef({ phase: 0, x: 0, y: 0 });
  useEffect(() => {
    const canvas = canvasRef.current,
      ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const state = motion.current;
    let frameId = 0,
      last = 0,
      aimX = 0,
      aimY = 0,
      visible = false;
    const paint = () => draw(ctx, state.phase, state.x, state.y);
    function frame(now: number) {
      if (now - last >= 1000 / 30) {
        const elapsed = Math.min(70, now - last);
        last = now;
        state.phase += elapsed * 0.00046;
        state.x += (aimX - state.x) * 0.12;
        state.y += (aimY - state.y) * 0.12;
        paint();
      }
      frameId = requestAnimationFrame(frame);
    }
    function sync() {
      cancelAnimationFrame(frameId);
      if (!paused && !document.hidden && visible) frameId = requestAnimationFrame(frame);
    }
    function move(e: PointerEvent) {
      if (!visible || paused || e.pointerType !== "mouse") return;
      aimX = e.clientX / window.innerWidth - 0.5;
      aimY = (e.clientY / window.innerHeight - 0.5) * 0.8;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    paint();
    observer.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);
  return (
    <canvas className="aurora-knot" width="720" height="720" ref={canvasRef} aria-hidden="true" />
  );
}
