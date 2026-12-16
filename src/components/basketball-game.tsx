"use client";

import { useCallback, useEffect, useRef, useState, type SVGProps } from "react";
import { RotateCcw, Trophy, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function BasketballIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19" />
      <path d="M12 2.5v19" />
      <path d="M5.5 5.2c2.8 2.4 4.2 4.7 4.2 6.8s-1.4 4.4-4.2 6.8" />
      <path d="M18.5 5.2c-2.8 2.4-4.2 4.7-4.2 6.8s1.4 4.4 4.2 6.8" />
    </svg>
  );
}

interface BasketballGameProps {
  open: boolean;
  onClose: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

const WIDTH = 520;
const HEIGHT = 340;
const GRAVITY = 0.42;
const BALL_RADIUS = 15;
const HOOP_Y = 128;
const RIM_LEFT = 398;
const RIM_RIGHT = 454;
const BACKBOARD_X = 466;
const BACKBOARD_TOP = 64;
const BACKBOARD_BOTTOM = 152;
const BEST_KEY = "portfolio-hoops-best";

export function BasketballGame({ open, onClose }: BasketballGameProps) {
  if (!open) return null;
  return <BasketballGameModal onClose={onClose} />;
}

function BasketballGameModal({ onClose }: { onClose: () => void }) {
  const { locale } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(() => {
    if (typeof window === "undefined") return 0;
    try {
      return Number(window.localStorage.getItem(BEST_KEY) ?? 0) || 0;
    } catch {
      return 0;
    }
  });
  const [banner, setBanner] = useState<string | null>(null);

  const stateRef = useRef({
    ballX: 110,
    ballY: 255,
    vx: 0,
    vy: 0,
    rotation: 0,
    inFlight: false,
    scoredThisShot: false,
    hitBackboard: false,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragCurrX: 0,
    dragCurrY: 0,
    netWave: 0,
    particles: [] as Particle[],
    score: 0,
    streak: 0,
    best: 0,
  });

  useEffect(() => {
    stateRef.current.best = best;
  }, [best]);

  const spawnBall = useCallback((randomizeX = true) => {
    const s = stateRef.current;
    s.ballX = randomizeX ? 80 + Math.random() * 140 : 110;
    s.ballY = 250 + (Math.random() * 24 - 12);
    s.vx = 0;
    s.vy = 0;
    s.inFlight = false;
    s.scoredThisShot = false;
    s.hitBackboard = false;
    s.dragging = false;
  }, []);

  const resetGame = useCallback(() => {
    const s = stateRef.current;
    s.score = 0;
    s.streak = 0;
    s.particles = [];
    setScore(0);
    setStreak(0);
    setBanner(null);
    spawnBall(false);
  }, [spawnBall]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let bannerTimeout: ReturnType<typeof setTimeout> | null = null;

    const triggerBanner = (text: string) => {
      setBanner(text);
      if (bannerTimeout) clearTimeout(bannerTimeout);
      bannerTimeout = setTimeout(() => setBanner(null), 1100);
    };

    const spawnConfetti = (cx: number, cy: number) => {
      const palette = ["#C6EBBE", "#A9DBB8", "#7CA5B8", "#38369A", "#F6FBF5"];
      for (let i = 0; i < 24; i++) {
        const angle = (Math.PI * 2 * i) / 24 + Math.random() * 0.3;
        const speed = 2 + Math.random() * 4.5;
        stateRef.current.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          life: 1,
          color: palette[i % palette.length],
          size: 3 + Math.random() * 3,
        });
      }
    };

    const collidePoint = (px: number, py: number) => {
      const s = stateRef.current;
      const dx = s.ballX - px;
      const dy = s.ballY - py;
      const dist = Math.hypot(dx, dy);
      const minDist = BALL_RADIUS + 4;
      if (dist < minDist && dist > 0.001) {
        const nx = dx / dist;
        const ny = dy / dist;
        s.ballX = px + nx * minDist;
        s.ballY = py + ny * minDist;
        const dot = s.vx * nx + s.vy * ny;
        if (dot < 0) {
          s.vx = (s.vx - 2 * dot * nx) * 0.72;
          s.vy = (s.vy - 2 * dot * ny) * 0.72;
        }
      }
    };

    const tick = () => {
      const s = stateRef.current;
      const isDark = document.documentElement.classList.contains("dark");

      // Physics update
      if (s.inFlight) {
        const prevY = s.ballY;
        s.vy += GRAVITY;
        s.ballX += s.vx;
        s.ballY += s.vy;
        s.rotation += s.vx * 0.04;

        // Backboard collision
        if (
          s.ballX + BALL_RADIUS > BACKBOARD_X &&
          s.ballX - BALL_RADIUS < BACKBOARD_X + 10 &&
          s.ballY > BACKBOARD_TOP - BALL_RADIUS &&
          s.ballY < BACKBOARD_BOTTOM + BALL_RADIUS &&
          s.vx > 0
        ) {
          s.ballX = BACKBOARD_X - BALL_RADIUS;
          s.vx = -s.vx * 0.72;
          s.hitBackboard = true;
        }

        // Rim edge collisions
        collidePoint(RIM_LEFT, HOOP_Y);
        collidePoint(RIM_RIGHT, HOOP_Y);

        // Score detection (passing downward through hoop)
        if (
          !s.scoredThisShot &&
          s.vy > 0 &&
          prevY <= HOOP_Y &&
          s.ballY >= HOOP_Y &&
          s.ballX > RIM_LEFT + 6 &&
          s.ballX < RIM_RIGHT - 6
        ) {
          s.scoredThisShot = true;
          s.netWave = 1;
          const isThree = s.ballX > 0 && s.streak >= 2;
          const pts = isThree ? 3 : 2;
          s.score += pts;
          s.streak += 1;
          setScore(s.score);
          setStreak(s.streak);

          if (s.score > s.best) {
            s.best = s.score;
            setBest(s.best);
            try {
              window.localStorage.setItem(BEST_KEY, String(s.best));
            } catch {
              // ignore storage errors
            }
          }

          spawnConfetti((RIM_LEFT + RIM_RIGHT) / 2, HOOP_Y + 12);
          if (!s.hitBackboard) {
            triggerBanner(
              locale === "es" ? `¡SWISH! +${pts}` : `SWISH! +${pts}`
            );
          } else {
            triggerBanner(locale === "es" ? `¡DOBLE! +${pts}` : `BUCKET! +${pts}`);
          }
        }

        // Floor / out of bounds -> reset ball
        if (s.ballY > HEIGHT + 40 || s.ballX > WIDTH + 50 || s.ballX < -50) {
          if (!s.scoredThisShot) {
            s.streak = 0;
            setStreak(0);
          }
          spawnBall(true);
        }
      }

      if (s.netWave > 0) {
        s.netWave = Math.max(0, s.netWave - 0.04);
      }

      // Update confetti particles
      s.particles = s.particles
        .map((p) => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.12,
          life: p.life - 0.025,
        }))
        .filter((p) => p.life > 0);

      // Draw court background
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      ctx.fillStyle = isDark ? "#050824" : "#F6FBF5";
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Subtle court lines
      ctx.strokeStyle = isDark
        ? "rgba(124, 165, 184, 0.16)"
        : "rgba(56, 54, 154, 0.12)";
      ctx.lineWidth = 1.5;
      // Floor line
      ctx.beginPath();
      ctx.moveTo(0, HEIGHT - 34);
      ctx.lineTo(WIDTH, HEIGHT - 34);
      ctx.stroke();
      // 3-point arc decoration
      ctx.beginPath();
      ctx.arc(BACKBOARD_X, HEIGHT - 34, 230, Math.PI, Math.PI * 1.5);
      ctx.stroke();

      // Pole
      ctx.fillStyle = isDark ? "#13194D" : "#7CA5B8";
      ctx.fillRect(BACKBOARD_X + 6, 108, 10, HEIGHT - 142);

      // Backboard
      ctx.fillStyle = isDark ? "#0B1038" : "#FFFFFF";
      ctx.strokeStyle = isDark ? "#A9DBB8" : "#020887";
      ctx.lineWidth = 2.5;
      ctx.fillRect(BACKBOARD_X, BACKBOARD_TOP, 8, BACKBOARD_BOTTOM - BACKBOARD_TOP);
      ctx.strokeRect(BACKBOARD_X, BACKBOARD_TOP, 8, BACKBOARD_BOTTOM - BACKBOARD_TOP);

      // Net (behind rim)
      const sway = Math.sin(s.netWave * Math.PI * 3) * 6 * s.netWave;
      ctx.strokeStyle = isDark
        ? "rgba(198, 235, 190, 0.7)"
        : "rgba(56, 54, 154, 0.45)";
      ctx.lineWidth = 1.4;
      const netTopY = HOOP_Y + 2;
      const netBottomY = HOOP_Y + 42;
      for (let i = 0; i <= 5; i++) {
        const t = i / 5;
        const topX = RIM_LEFT + 4 + t * (RIM_RIGHT - RIM_LEFT - 8);
        const botX = RIM_LEFT + 12 + t * (RIM_RIGHT - RIM_LEFT - 24) + sway;
        ctx.beginPath();
        ctx.moveTo(topX, netTopY);
        ctx.lineTo(botX, netBottomY);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(RIM_LEFT + 8 + sway * 0.5, HOOP_Y + 20);
      ctx.lineTo(RIM_RIGHT - 8 + sway * 0.5, HOOP_Y + 20);
      ctx.moveTo(RIM_LEFT + 11 + sway, HOOP_Y + 36);
      ctx.lineTo(RIM_RIGHT - 11 + sway, HOOP_Y + 36);
      ctx.stroke();

      // Aim trajectory preview while dragging
      if (s.dragging && !s.inFlight) {
        const vx = Math.max(-16, Math.min(16, (s.dragStartX - s.dragCurrX) * 0.14));
        const vy = Math.max(-18, Math.min(6, (s.dragStartY - s.dragCurrY) * 0.14));
        ctx.fillStyle = isDark ? "#C6EBBE" : "#38369A";
        for (let step = 2; step <= 20; step += 2) {
          const px = s.ballX + vx * step;
          const py = s.ballY + vy * step + 0.5 * GRAVITY * step * step;
          if (py > HEIGHT - 34) break;
          ctx.globalAlpha = Math.max(0.15, 1 - step / 22);
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // Draw basketball
      ctx.save();
      ctx.translate(s.ballX, s.ballY);
      ctx.rotate(s.rotation);
      const grad = ctx.createRadialGradient(-4, -4, 2, 0, 0, BALL_RADIUS);
      if (isDark) {
        grad.addColorStop(0, "#C6EBBE");
        grad.addColorStop(0.65, "#A9DBB8");
        grad.addColorStop(1, "#7CA5B8");
      } else {
        grad.addColorStop(0, "#7CA5B8");
        grad.addColorStop(0.6, "#38369A");
        grad.addColorStop(1, "#020887");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, BALL_RADIUS, 0, Math.PI * 2);
      ctx.fill();

      // Seams
      ctx.strokeStyle = isDark ? "#020887" : "#C6EBBE";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-BALL_RADIUS, 0);
      ctx.lineTo(BALL_RADIUS, 0);
      ctx.moveTo(0, -BALL_RADIUS);
      ctx.lineTo(0, BALL_RADIUS);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-BALL_RADIUS * 0.72, 0, BALL_RADIUS * 0.72, -Math.PI / 2.6, Math.PI / 2.6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(BALL_RADIUS * 0.72, 0, BALL_RADIUS * 0.72, Math.PI - Math.PI / 2.6, Math.PI + Math.PI / 2.6);
      ctx.stroke();
      ctx.restore();

      // Rim (in front of ball for depth)
      ctx.strokeStyle = isDark ? "#C6EBBE" : "#38369A";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(RIM_LEFT, HOOP_Y);
      ctx.lineTo(RIM_RIGHT, HOOP_Y);
      ctx.stroke();

      // Confetti particles
      for (const p of s.particles) {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (bannerTimeout) clearTimeout(bannerTimeout);
    };
  }, [locale, spawnBall]);

  const getCanvasPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * WIDTH,
      y: ((clientY - rect.top) / rect.height) * HEIGHT,
    };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    if (s.inFlight) return;
    const pt = getCanvasPoint(event.clientX, event.clientY);
    s.dragging = true;
    s.dragStartX = pt.x;
    s.dragStartY = pt.y;
    s.dragCurrX = pt.x;
    s.dragCurrY = pt.y;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const pt = getCanvasPoint(event.clientX, event.clientY);
    s.dragCurrX = pt.x;
    s.dragCurrY = pt.y;
  };

  const handlePointerUp = () => {
    const s = stateRef.current;
    if (!s.dragging || s.inFlight) return;
    s.dragging = false;
    const dx = s.dragStartX - s.dragCurrX;
    const dy = s.dragStartY - s.dragCurrY;
    if (Math.hypot(dx, dy) < 12) return;
    s.vx = Math.max(-16, Math.min(16, dx * 0.14));
    s.vy = Math.max(-18, Math.min(6, dy * 0.14));
    s.inFlight = true;
  };

  const isEs = locale === "es";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEs ? "Mini-juego de baloncesto" : "Basketball mini-game"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-accent-soft text-fg">
              <BasketballIcon className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-fg">
                {isEs ? "Tiro al aro · Easter Egg" : "Hoop Shot · Easter Egg"}
              </h3>
              <p className="font-mono text-[11px] text-fg-muted">
                {isEs
                  ? "Arrastrá hacia atrás para apuntar y soltá para lanzar"
                  : "Drag back to aim and release to shoot"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={resetGame}
              aria-label={isEs ? "Reiniciar" : "Reset"}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-fg-muted transition-colors hover:bg-accent-soft hover:text-fg"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={isEs ? "Cerrar" : "Close"}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-fg-muted transition-colors hover:bg-accent-soft hover:text-fg"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 border-b border-line bg-surface-alt font-mono text-xs">
          <div className="px-4 py-2.5 text-center">
            <p className="text-[10px] uppercase tracking-wider text-fg-muted">
              {isEs ? "Puntos" : "Score"}
            </p>
            <p className="mt-0.5 text-lg font-bold text-fg">{score}</p>
          </div>
          <div className="border-x border-line px-4 py-2.5 text-center">
            <p className="text-[10px] uppercase tracking-wider text-fg-muted">
              {isEs ? "Racha" : "Streak"}
            </p>
            <p className="mt-0.5 text-lg font-bold text-accent">{streak}</p>
          </div>
          <div className="px-4 py-2.5 text-center">
            <p className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-fg-muted">
              <Trophy className="h-3 w-3 text-accent" />
              {isEs ? "Récord" : "Best"}
            </p>
            <p className="mt-0.5 text-lg font-bold text-fg">{best}</p>
          </div>
        </div>

        <div className="relative select-none bg-bg">
          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="block w-full cursor-crosshair touch-none"
          />
          {banner && (
            <div className="pointer-events-none absolute inset-x-0 top-5 flex justify-center">
              <span className="rounded-full border border-line-strong bg-primary px-4 py-1 font-mono text-xs font-bold tracking-wider text-primary-fg shadow-md">
                {banner}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
