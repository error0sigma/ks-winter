import { useEffect, useRef } from "react";

/**
 * Зимние эффекты (чисто визуальные):
 *  - canvas-снегопад в 3 слоя глубины (дальний мелкий, средний, ближний крупный и размытый);
 *  - плавное появление блоков при прокрутке (IntersectionObserver).
 * Учитывает prefers-reduced-motion, паузу в фоновой вкладке и слабые мобильные устройства.
 */

interface Flake {
  x: number;
  y: number;
  r: number; // радиус (css px)
  vy: number; // скорость падения, px/с
  drift: number; // собственный снос, px/с
  sway: number; // амплитуда качания, px/с
  swaySpeed: number;
  phase: number;
  alpha: number;
  twinkle: number; // 0 — не мерцает
  layer: 0 | 1 | 2;
  warm: boolean;
}

function makeSprite(size: number, rgb: string, core: number, mid: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  if (!g) return c;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(${rgb},${core})`);
  grad.addColorStop(0.45, `rgba(${rgb},${mid})`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function startSnow(canvas: HTMLCanvasElement, reduced: boolean): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const sprites = {
    cool: makeSprite(32, "234,242,255", 1, 0.85),
    warm: makeSprite(32, "255,226,176", 1, 0.8),
    soft: makeSprite(64, "226,238,255", 0.6, 0.32),
  };

  let w = 0;
  let h = 0;
  let dpr = 1;
  let flakes: Flake[] = [];
  let raf = 0;
  let last = 0;
  let running = false;
  let isMobile = false;

  const targetCount = () => {
    if (w < 640) return 46;
    if (w < 1024) return 85;
    return Math.min(150, Math.round((w * h) / 12000));
  };

  const spawn = (layer: 0 | 1 | 2, anywhere: boolean): Flake => {
    const r = layer === 0 ? rand(0.7, 1.3) : layer === 1 ? rand(1.5, 2.7) : rand(3.4, 6.5);
    return {
      x: rand(0, w),
      y: anywhere ? rand(0, h) : -r * 2,
      r,
      vy: layer === 0 ? rand(14, 26) : layer === 1 ? rand(30, 52) : rand(64, 98),
      drift: rand(-5, 5),
      sway: rand(4, layer === 2 ? 20 : 12),
      swaySpeed: rand(0.4, 1.2),
      phase: rand(0, Math.PI * 2),
      alpha: layer === 0 ? rand(0.4, 0.65) : layer === 1 ? rand(0.6, 0.9) : rand(0.25, 0.45),
      twinkle: layer < 2 && Math.random() < 0.22 ? rand(1.2, 3.2) : 0,
      layer,
      warm: layer < 2 && Math.random() < 0.14,
    };
  };

  const populate = () => {
    const total = reduced ? Math.round(targetCount() * 0.6) : targetCount();
    const near = Math.max(2, Math.round(total * 0.08));
    const mid = Math.round(total * 0.34);
    const far = total - near - mid;
    const next: Flake[] = [];
    for (let i = 0; i < far; i++) next.push(spawn(0, true));
    for (let i = 0; i < mid; i++) next.push(spawn(1, true));
    for (let i = 0; i < near; i++) next.push(spawn(2, true));
    flakes = next;
  };

  const resize = (initial: boolean) => {
    const nw = window.innerWidth;
    const nh = window.innerHeight;
    const widthChanged = nw !== w;
    isMobile = nw < 768;
    dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);
    w = nw;
    h = nh;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    // на мобильных адресная строка меняет высоту при скролле — снежинки не пересоздаём
    if (initial || widthChanged) populate();
    if (reduced) draw(0);
  };

  const draw = (t: number) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      let a = f.alpha;
      if (f.twinkle) a *= 0.55 + 0.45 * Math.sin(t * f.twinkle + f.phase);
      const d = f.r * 2 * (f.layer === 2 ? 1.6 : 2.2);
      ctx.globalAlpha = a;
      const sprite = f.layer === 2 ? sprites.soft : f.warm ? sprites.warm : sprites.cool;
      ctx.drawImage(sprite, f.x - d / 2, f.y - d / 2, d, d);
    }
    ctx.globalAlpha = 1;
  };

  const step = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(step);
    // на мобильных ограничиваем ~30 fps
    if (isMobile && now - last < 32) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = now / 1000;
    const wind = Math.sin(t * 0.13) * 7 + 5;
    for (const f of flakes) {
      f.y += f.vy * dt;
      f.x += (f.drift + wind * (f.layer === 2 ? 1.4 : f.layer === 1 ? 1 : 0.6) + Math.sin(t * f.swaySpeed + f.phase) * f.sway) * dt;
      if (f.y - f.r > h) {
        f.y = -f.r * 2;
        f.x = rand(0, w);
      }
      if (f.x > w + 20) f.x = -20;
      else if (f.x < -20) f.x = w + 20;
    }
    draw(t);
  };

  const start = () => {
    if (running || reduced) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(step);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const onVisibility = () => (document.hidden ? stop() : start());
  let resizeTimer = 0;
  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => resize(false), 150);
  };

  resize(true);
  draw(0);
  start();
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("resize", onResize, { passive: true });

  return () => {
    stop();
    window.clearTimeout(resizeTimer);
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("resize", onResize);
  };
}

/** Блоки, которые плавно появляются при прокрутке. */
const REVEAL_SELECTOR = [
  'main section > div > *:not([class*="columns-"]):not([class*="lg:grid-cols-4"])',
  'main [class*="columns-"] > figure',
  'main [class*="lg:grid-cols-4"] > figure',
  "footer > div > *",
].join(",");

function startReveal(): () => void {
  const root = document.documentElement;
  if (!("IntersectionObserver" in window)) return () => {};
  root.setAttribute("data-winter", "");

  const io = new IntersectionObserver(
    (entries) => {
      let idx = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.style.setProperty("--reveal-delay", `${Math.min(idx * 80, 320)}ms`);
        el.setAttribute("data-revealed", "");
        io.unobserve(el);
        idx++;
      }
    },
    { threshold: 0, rootMargin: "0px 0px -6% 0px" },
  );

  const register = (el: Element) => {
    if (el.hasAttribute("data-reveal")) return;
    el.setAttribute("data-reveal", "");
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight) {
      // уже на экране (или выше него) — показываем сразу, без «мигания»
      el.setAttribute("data-reveal-instant", "");
      el.setAttribute("data-revealed", "");
    } else {
      io.observe(el);
    }
  };

  const scan = (scope: ParentNode) => {
    scope.querySelectorAll(REVEAL_SELECTOR).forEach(register);
  };

  scan(document);

  const mo = new MutationObserver((records) => {
    for (const rec of records) {
      rec.addedNodes.forEach((node) => {
        if (node.nodeType !== 1) return;
        const el = node as Element;
        if (el.matches(REVEAL_SELECTOR)) register(el);
        scan(el);
      });
    }
  });
  mo.observe(document.body, { childList: true, subtree: true });

  return () => {
    mo.disconnect();
    io.disconnect();
    root.removeAttribute("data-winter");
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      el.removeAttribute("data-reveal");
      el.removeAttribute("data-revealed");
      el.removeAttribute("data-reveal-instant");
    });
  };
}

export function WinterEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = canvasRef.current;
    let stopSnow = canvas ? startSnow(canvas, mq.matches) : () => {};
    let stopReveal = mq.matches ? () => {} : startReveal();

    const onChange = () => {
      stopSnow();
      stopReveal();
      stopSnow = canvas ? startSnow(canvas, mq.matches) : () => {};
      stopReveal = mq.matches ? () => {} : startReveal();
    };
    mq.addEventListener("change", onChange);

    return () => {
      mq.removeEventListener("change", onChange);
      stopSnow();
      stopReveal();
    };
  }, []);

  return <canvas ref={canvasRef} className="winter-snow" aria-hidden="true" />;
}
