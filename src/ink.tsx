import { useEffect, useRef, useState } from "react";
import catPeek from "./img/cat-peek.webp";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A stroke of ink that follows the mouse, or the finger while swiping, and dries up behind it.
 * Nothing runs while the pointer is still.
 */
export function InkTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx || calm()) return;
    let points: { x: number; y: number; t: number; w: number; start: boolean }[] = [];
    let frame = 0;
    let life = 380;

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
    };

    const draw = (now: number) => {
      points = points.filter((p) => now - p.t < life);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      // White first, then ink on top, so the stroke shows on dark pages too.
      for (const [colour, extra] of [["#fff", 4], ["#141414", 0]] as const) {
        ctx.strokeStyle = colour;
        for (let i = 1; i < points.length; i++) {
          const a = points[i - 1], b = points[i], before = points[i - 2];
          if (b.start) continue;
          const from = a.start || !before ? a : { x: (before.x + a.x) / 2, y: (before.y + a.y) / 2 };
          const left = 1 - (now - b.t) / life;
          ctx.lineWidth = b.w * left + extra * Math.min(1, left * 3);
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
          ctx.stroke();
        }
      }
      frame = points.length ? requestAnimationFrame(draw) : 0;
    };

    const add = (x: number, y: number, start: boolean, thick: number) => {
      const last = points[points.length - 1];
      const speed = last && !start ? Math.hypot(x - last.x, y - last.y) : 0;
      if (last && !start && speed < 2) return;
      points.push({ x, y, t: performance.now(), w: Math.max(3.5, thick - speed / 14), start: start || !last });
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const mouse = (e: PointerEvent) => {
      if (e.pointerType === "mouse") { life = 380; add(e.clientX, e.clientY, false, 11); }
    };
    const touch = (e: TouchEvent) => {
      life = 750; // a phone reports a swipe less often, so its ink stays a little longer
      const t = e.touches[0];
      if (t) add(t.clientX, t.clientY, e.type === "touchstart", 16);
    };

    size();
    addEventListener("resize", size);
    addEventListener("pointermove", mouse, { passive: true });
    addEventListener("touchstart", touch, { passive: true });
    addEventListener("touchmove", touch, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", size);
      removeEventListener("pointermove", mouse);
      removeEventListener("touchstart", touch);
      removeEventListener("touchmove", touch);
    };
  }, []);

  return <canvas ref={ref} className="ink-trail" aria-hidden="true" />;
}

/** Phones only: the cat peeks up when the page is still, ducks while it scrolls, and answers a tap. */
export function Cat() {
  const [up, setUp] = useState(false);
  const [says, setSays] = useState(0);

  useEffect(() => {
    if (!matchMedia("(hover: none)").matches) return;
    let timer = 0;
    const settle = () => setUp(scrollY > innerHeight * 0.6 && scrollY + innerHeight < document.documentElement.scrollHeight - 160);
    const scroll = () => {
      setUp(false);
      clearTimeout(timer);
      timer = window.setTimeout(settle, 700);
    };
    addEventListener("scroll", scroll, { passive: true });
    return () => { clearTimeout(timer); removeEventListener("scroll", scroll); };
  }, []);

  useEffect(() => {
    if (!says) return;
    const timer = setTimeout(() => setSays(0), 1300);
    return () => clearTimeout(timer);
  }, [says]);

  return (
    <button type="button" className={`cat${up ? " up" : ""}`} aria-label="Pet the cat" tabIndex={up ? 0 : -1} aria-hidden={!up} onClick={() => setSays((n) => n + 1)}>
      {says > 0 && <span key={says} className="meow" lang="ja" aria-hidden="true">ニャー!</span>}
      <img key={`cat${says}`} src={catPeek} width={220} height={242} alt="" loading="lazy" />
    </button>
  );
}
