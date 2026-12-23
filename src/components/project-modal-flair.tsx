"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

interface ProjectModalFlairProps {
  projectId: string;
}

export function ProjectModalFlair({ projectId }: ProjectModalFlairProps) {
  switch (projectId) {
    case "nba-courtlens":
      return <NbaCourtLensFlair />;
    case "undead-flags":
      return <UndeadFlagsFlair />;
    case "agente-fisica":
      return <PhysicsOrbitFlair />;
    case "token-challenge":
      return <TokenChainFlair />;
    case "sistema-sala-medica":
      return <MedicalEcgFlair />;
    case "agua-ya":
      return <WaterFeedbackFlair />;
    case "2048-game":
      return <Game2048Flair />;
    case "mario-java":
      return <MarioWalkFlair />;
    case "agua-ya-analytics":
      return <AnalyticsChartFlair />;
    case "agua-ya-controlplane":
      return <ControlPlaneNetworkFlair />;
    default:
      return null;
  }
}

/* 0. NBA CourtLens — Logo NBA flotando y rotando en su propio eje */
function NbaCourtLensFlair() {
  return (
    <div
      className="relative flex h-24 w-24 flex-col items-center justify-center"
      style={{ perspective: 700 }}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-tr from-indigo/25 via-steel/25 to-mint/25 blur-lg dark:from-indigo/45 dark:via-steel/30 dark:to-mint/25"
      />

      {/* Floating + 3D axis-spinning NBA logo */}
      <motion.div
        animate={{ y: [-3, 3, -3] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="relative flex items-center justify-center"
      >
        <motion.div
          animate={{ rotateY: [0, 360] }}
          transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-20 w-20 drop-shadow-[0_8px_14px_rgba(2,8,135,0.22)] dark:drop-shadow-[0_8px_16px_rgba(198,235,190,0.22)]"
        >
          <Image
            src="/images/nba-logo-nba-icon-transparent-free-png.webp"
            alt="NBA CourtLens"
            fill
            sizes="80px"
            className="object-contain"
          />
        </motion.div>
      </motion.div>

      {/* Subtle levitation floor shadow */}
      <motion.span
        aria-hidden="true"
        animate={{ scaleX: [0.85, 1.08, 0.85], opacity: [0.22, 0.42, 0.22] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="mt-1 h-1.5 w-10 rounded-full bg-navy/30 blur-[2px] dark:bg-mint/30"
      />
    </div>
  );
}

/* 0b. Undead Flags — Soldado pixel-art sin fondo disparando ráfagas con retroceso */
function UndeadFlagsFlair() {
  return (
    <div className="relative flex h-20 w-44 items-end overflow-hidden pb-1.5">
      {/* Transparent soldier sprite standing directly on the ground with recoil */}
      <motion.div
        animate={{ x: [0, -3, 0, -2, 0] }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          times: [0, 0.12, 0.28, 0.45, 0.65],
          ease: "easeOut",
        }}
        className="relative z-10 h-[70px] w-[62px] shrink-0"
      >
        <Image
          src="/images/soldado-disparando-transparent.png"
          alt="Undead Flags Soldier"
          fill
          unoptimized
          sizes="64px"
          className="object-contain object-bottom [image-rendering:pixelated]"
        />
      </motion.div>

      {/* Tracer bullets firing from the rifle muzzle to the right */}
      <div className="relative h-[70px] flex-1 overflow-hidden">
        {[0, 0.45, 0.9].map((delay, idx) => (
          <motion.span
            key={idx}
            initial={{ x: -6, opacity: 0 }}
            animate={{ x: [-6, 112], opacity: [0, 1, 1, 0] }}
            transition={{
              repeat: Infinity,
              duration: 0.72,
              delay,
              repeatDelay: 0.78,
              ease: "linear",
            }}
            className="absolute top-[22px] h-[3px] w-4 rounded-full bg-gradient-to-r from-amber-400 via-mint to-primary shadow-[0_0_6px_rgba(251,191,36,0.8)]"
          />
        ))}

        {/* Impact spark at the far right */}
        <motion.span
          animate={{
            scale: [0.3, 1.35, 0.3],
            opacity: [0, 0.95, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 0.72,
            delay: 0.6,
            repeatDelay: 0.78,
            ease: "easeOut",
          }}
          className="absolute right-1.5 top-[18px] h-2.5 w-2.5 rounded-full bg-mint shadow-[0_0_8px_rgba(198,235,190,0.95)]"
        />
      </div>

      {/* Subtle pixel ground strip running beneath the entire scene */}
      <div className="absolute inset-x-0 bottom-0 flex h-1.5 gap-[2px]">
        {Array.from({ length: 12 }).map((_, idx) => (
          <span
            key={idx}
            className="h-full flex-1 rounded-[1px] bg-steel/40 dark:bg-steel/30"
          />
        ))}
      </div>
    </div>
  );
}

/* 1. Agente Física I — Partícula orbitando con vectores v, a_c y tracker HSV */
function PhysicsOrbitFlair() {
  const R = 42;

  return (
    <div className="flex items-center justify-center">
      <svg
        width="124"
        height="124"
        viewBox="-72 -72 144 144"
        fill="none"
        aria-hidden="true"
        className="overflow-visible"
      >
        <defs>
          <radialGradient id="physics-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A9DBB8" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#A9DBB8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle ambient field */}
        <circle cx="0" cy="0" r="56" fill="url(#physics-glow)" />

        {/* Subtle coordinate crosshairs */}
        <line
          x1="-56"
          y1="0"
          x2="56"
          y2="0"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
          className="text-steel"
        />
        <line
          x1="0"
          y1="-56"
          x2="0"
          y2="56"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
          className="text-steel"
        />

        {/* Continuous solid circular trajectory */}
        <circle
          cx="0"
          cy="0"
          r={R}
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="1.75"
          className="text-steel"
        />

        {/* Center origin point */}
        <circle cx="0" cy="0" r="2.8" className="fill-steel" />
        <circle
          cx="0"
          cy="0"
          r="5.5"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1"
          className="text-steel"
        />

        {/* Rotating physics assembly strictly pivoted at SVG origin (0, 0) */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 0 0"
            to="-360 0 0"
            dur="5.5s"
            repeatCount="indefinite"
          />

          {/* Subtle motion trail arc behind the particle */}
          <path
            d={`M ${R} 0 A ${R} ${R} 0 0 1 29.7 29.7`}
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="text-sage dark:text-mint"
          />

          {/* Radius line (r) */}
          <line
            x1="0"
            y1="0"
            x2={R}
            y2="0"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            className="text-fg-muted"
          />

          {/* Centripetal acceleration vector (a_c) pointing inward */}
          <line
            x1={R - 6}
            y1="0"
            x2={17}
            y2="0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-accent"
          />
          <polygon points="13,0 20,-3.3 20,3.3" className="fill-accent" />

          {/* Tangential velocity vector (v) perpendicular to radius */}
          <line
            x1={R}
            y1="-6"
            x2={R}
            y2="-30"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-indigo dark:text-mint"
          />
          <polygon
            points={`${R},-35 ${R - 3.5},-27.5 ${R + 3.5},-27.5`}
            className="fill-indigo dark:fill-mint"
          />

          {/* HSV computer-vision tracking brackets around particle */}
          <g
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            className="text-accent"
          >
            <path d={`M ${R - 8} -4.5 V -8 H ${R - 4.5}`} />
            <path d={`M ${R + 4.5} -8 H ${R + 8} V -4.5`} />
            <path d={`M ${R - 8} 4.5 V 8 H ${R - 4.5}`} />
            <path d={`M ${R + 4.5} 8 H ${R + 8} V 4.5`} />
          </g>

          {/* Particle dead-on the circular orbit */}
          <circle
            cx={R}
            cy="0"
            r="5"
            className="fill-primary stroke-surface"
            strokeWidth="1.8"
          />
        </g>
      </svg>
    </div>
  );
}

/* 2. Token VRD-ZF — Logo real del token girando en 3D con brillo sutil */
function TokenChainFlair() {
  return (
    <div
      className="relative flex h-24 w-24 items-center justify-center"
      style={{ perspective: 700 }}
    >
      {/* Subtle ambient glow behind the coin */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-tr from-steel/30 via-mint/25 to-indigo/25 blur-lg dark:from-indigo/45 dark:via-mint/25 dark:to-steel/30"
      />

      {/* Floating + 3D spinning coin */}
      <motion.div
        animate={{ y: [-2, 2, -2] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
        className="relative flex items-center justify-center"
      >
        <motion.div
          animate={{ rotateY: [0, 360] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-20 w-20 drop-shadow-[0_8px_16px_rgba(2,8,135,0.22)] dark:drop-shadow-[0_8px_18px_rgba(198,235,190,0.2)]"
        >
          <Image
            src="/images/iconosinfondo.png"
            alt="Token VRD-ZF"
            fill
            sizes="80px"
            className="object-contain"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* 3. Sistema de Sala Médica — Pulso ECG P-Q-R-S-T elaborado sin recuadro */
function MedicalEcgFlair() {
  const ecgPath =
    "M 4 36 H 26 Q 31 36 34 31 Q 37 26 40 31 Q 42 36 46 36 L 51 42 L 58 10 L 66 52 L 73 32 Q 76 36 82 36 Q 89 36 93 29 Q 97 22 102 29 Q 106 36 112 36 H 146";

  return (
    <div className="relative flex items-center justify-center py-1">
      <svg
        width="160"
        height="64"
        viewBox="0 0 160 64"
        fill="none"
        aria-hidden="true"
        className="overflow-visible"
      >
        <defs>
          <linearGradient id="ecg-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7CA5B8" stopOpacity="0.15" />
            <stop offset="45%" stopColor="#38369A" stopOpacity="0.9" />
            <stop offset="85%" stopColor="#A9DBB8" stopOpacity="1" />
            <stop offset="100%" stopColor="#C6EBBE" stopOpacity="1" />
          </linearGradient>
          <filter id="ecg-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle baseline & faint oscilloscope ticks */}
        <line
          x1="4"
          y1="36"
          x2="146"
          y2="36"
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeWidth="1"
          className="text-steel"
        />
        {[28, 58, 88, 118].map((x) => (
          <line
            key={x}
            x1={x}
            y1="14"
            x2={x}
            y2="54"
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeWidth="1"
            className="text-steel"
          />
        ))}

        {/* Ghost trace */}
        <path
          d={ecgPath}
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-steel"
        />

        {/* Animated glowing ECG waveform */}
        <motion.path
          d={ecgPath}
          stroke="url(#ecg-stroke)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#ecg-glow)"
          initial={{ pathLength: 0, pathOffset: 0, opacity: 0.9 }}
          animate={{
            pathLength: [0, 0.7, 0.7, 0],
            pathOffset: [0, 0, 0.3, 1],
            opacity: [0.5, 1, 1, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.6,
            ease: "easeInOut",
          }}
        />

        {/* Leading glowing pulse dot traveling along the exact ECG curve */}
        <circle r="3.4" className="fill-primary" filter="url(#ecg-glow)">
          <animateMotion
            dur="2.6s"
            repeatCount="indefinite"
            path={ecgPath}
            keyPoints="0;1"
            keyTimes="0;1"
            calcMode="linear"
          />
        </circle>

        {/* Subtle pulsing medical cross badge at the right end */}
        <motion.g
          animate={{ scale: [1, 1.18, 1] }}
          transition={{
            repeat: Infinity,
            duration: 1.3,
            ease: "easeInOut",
          }}
          style={{ originX: "152px", originY: "36px" }}
        >
          <circle
            cx="152"
            cy="36"
            r="7"
            className="fill-mint/45 stroke-accent dark:fill-indigo/60"
            strokeWidth="1.2"
          />
          <path
            d="M152 32.5V39.5M148.5 36H155.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            className="text-navy dark:text-mint"
          />
        </motion.g>
      </svg>
    </div>
  );
}

/* 4. Agua Ya! Feedback — Gota con onda en agua + 5 estrellas iluminándose */
function WaterFeedbackFlair() {
  return (
    <div className="flex items-center gap-3 py-1">
      {/* Detailed water droplet with concentric ripple */}
      <div className="relative flex h-12 w-10 items-center justify-center">
        {/* Expanding concentric water ripples at the base */}
        <svg
          width="40"
          height="16"
          viewBox="0 0 40 16"
          fill="none"
          aria-hidden="true"
          className="absolute bottom-0"
        >
          <motion.ellipse
            cx="20"
            cy="8"
            rx="14"
            ry="4.5"
            stroke="currentColor"
            strokeWidth="1.2"
            className="text-steel"
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{ scale: [0.35, 1.15], opacity: [0.7, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2.2,
              times: [0, 1],
              ease: "easeOut",
            }}
          />
          <motion.ellipse
            cx="20"
            cy="8"
            rx="14"
            ry="4.5"
            stroke="currentColor"
            strokeWidth="1"
            className="text-mint dark:text-sage"
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{ scale: [0.35, 1.15], opacity: [0.6, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2.2,
              delay: 0.55,
              ease: "easeOut",
            }}
          />
        </svg>

        {/* Glossy water droplet */}
        <motion.svg
          width="24"
          height="30"
          viewBox="0 0 24 30"
          fill="none"
          aria-hidden="true"
          animate={{ y: [-5, 3, -5], scaleY: [1.05, 0.94, 1.05] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="relative -mt-2 drop-shadow-[0_3px_6px_rgba(124,165,184,0.35)]"
        >
          <defs>
            <linearGradient
              id="water-drop-grad"
              x1="4"
              y1="2"
              x2="20"
              y2="28"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#C6EBBE" />
              <stop offset="55%" stopColor="#7CA5B8" />
              <stop offset="100%" stopColor="#38369A" />
            </linearGradient>
          </defs>
          <path
            d="M12 1.8C12 1.8 3.2 11.4 3.2 18.2C3.2 23.1 7.1 27.2 12 27.2C16.9 27.2 20.8 23.1 20.8 18.2C20.8 11.4 12 1.8 12 1.8Z"
            fill="url(#water-drop-grad)"
            stroke="currentColor"
            strokeWidth="1.2"
            className="text-indigo/40 dark:text-mint/60"
          />
          {/* Specular highlight */}
          <path
            d="M8.4 15.5C7.6 17.4 7.8 19.6 8.8 21.1"
            stroke="#F6FBF5"
            strokeOpacity="0.85"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.svg>
      </div>

      {/* 5 stars lighting up sequentially with subtle pop */}
      <div className="flex items-center gap-1">
        {[0, 1, 2, 3, 4].map((idx) => (
          <motion.svg
            key={idx}
            width="17"
            height="17"
            viewBox="0 0 24 24"
            aria-hidden="true"
            animate={{
              scale: [0.85, 1.25, 1],
              opacity: [0.25, 1, 0.95],
              y: [0, -2.5, 0],
            }}
            transition={{
              repeat: Infinity,
              repeatDelay: 1.4,
              duration: 0.5,
              delay: idx * 0.16,
              ease: "easeOut",
            }}
            className="fill-primary stroke-accent drop-shadow-[0_2px_6px_rgba(169,219,184,0.4)]"
            strokeWidth="1"
          >
            <path d="M12 2.2l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.06 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z" />
          </motion.svg>
        ))}
      </div>
    </div>
  );
}

/* 5. 2048 Game — Mini tablero 2×2 con deslizamiento y fusión real 2+2→4, 4+4→8 */
function Game2048Flair() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 1050);
    return () => clearInterval(id);
  }, []);

  // Tile coordinates on a 2x2 grid: each cell is 34px + 6px gap = 40px stride
  const tiles =
    step === 0
      ? [
          { id: "t1", value: 2, x: 0, y: 0, tone: "light" },
          { id: "t2", value: 2, x: 40, y: 0, tone: "light" },
          { id: "t3", value: 4, x: 0, y: 40, tone: "mid" },
        ]
      : step === 1
        ? [
            { id: "t1", value: 4, x: 0, y: 0, tone: "mid", pop: true },
            { id: "t3", value: 4, x: 0, y: 40, tone: "mid" },
            { id: "t4", value: 2, x: 40, y: 40, tone: "light", fresh: true },
          ]
        : step === 2
          ? [
              { id: "t3", value: 8, x: 0, y: 40, tone: "hero", pop: true },
              { id: "t4", value: 2, x: 40, y: 40, tone: "light" },
              { id: "t5", value: 2, x: 40, y: 0, tone: "light", fresh: true },
            ]
          : [
              { id: "t3", value: 8, x: 0, y: 40, tone: "hero" },
              { id: "t4", value: 4, x: 40, y: 40, tone: "mid", pop: true },
            ];

  const toneClasses: Record<string, string> = {
    light:
      "border border-line bg-surface text-fg shadow-2xs",
    mid:
      "border border-sage/70 bg-mint/80 text-navy shadow-xs dark:border-steel/60 dark:bg-steel/35 dark:text-mint",
    hero:
      "border border-indigo/60 bg-primary text-primary-fg shadow-[0_4px_12px_rgba(56,54,154,0.32)] dark:border-mint dark:shadow-[0_4px_12px_rgba(198,235,190,0.28)]",
  };

  return (
    <div className="relative h-[86px] w-[86px] rounded-xl bg-surface-alt/90 p-1.5 shadow-inner ring-1 ring-line">
      {/* 2x2 empty cell slots */}
      <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1.5">
        {[0, 1, 2, 3].map((cell) => (
          <div
            key={cell}
            className="rounded-lg bg-steel/15 dark:bg-steel/10"
          />
        ))}
      </div>

      {/* Animated sliding & merging tiles */}
      <div className="pointer-events-none absolute inset-1.5">
        <AnimatePresence>
          {tiles.map((tile) => (
            <motion.div
              key={`${tile.id}-${tile.value}`}
              initial={
                tile.fresh
                  ? { x: tile.x, y: tile.y, scale: 0.4, opacity: 0 }
                  : tile.pop
                    ? { x: tile.x, y: tile.y, scale: 1.22, opacity: 1 }
                    : { x: tile.x, y: tile.y, scale: 1, opacity: 1 }
              }
              animate={{ x: tile.x, y: tile.y, scale: 1, opacity: 1 }}
              exit={{ scale: 0.75, opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className={`absolute flex h-[34px] w-[34px] items-center justify-center rounded-lg font-mono text-sm font-bold ${toneClasses[tile.tone]}`}
            >
              {tile.value}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* 6. Mario Game in Java — Sprite real de Mario + Bloque ? animado + moneda */
function MarioWalkFlair() {
  return (
    <div className="relative h-20 w-44 overflow-hidden">
      {/* Coin popping out of the ? block right when Mario bumps it */}
      <motion.div
        animate={{
          y: [18, 18, -2, 8, 18],
          opacity: [0, 0, 1, 1, 0],
          scaleX: [1, 1, 0.35, 1, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 3.4,
          times: [0, 0.45, 0.56, 0.68, 0.76],
          ease: "easeOut",
        }}
        className="absolute left-1/2 top-0.5 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-amber-600 bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.7)]"
      >
        <span className="h-2 w-0.5 rounded-full bg-amber-600/80" />
      </motion.div>

      {/* Real animated Question Block GIF bumping upward on hit */}
      <motion.div
        animate={{ y: [0, 0, -6, 0, 0] }}
        transition={{
          repeat: Infinity,
          duration: 3.4,
          times: [0, 0.44, 0.5, 0.58, 1],
          ease: "easeOut",
        }}
        className="absolute left-1/2 top-4 h-6 w-6 -translate-x-1/2"
      >
        <Image
          src="/images/BloqueDePregunta.gif"
          alt="Bloque de pregunta"
          fill
          unoptimized
          sizes="24px"
          className="object-contain [image-rendering:pixelated]"
        />
      </motion.div>

      {/* Real Mario sprite running across and jumping to hit the ? block */}
      <motion.div
        animate={{
          x: [-28, 62, 74, 86, 176],
          y: [0, 0, -24, 0, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 3.4,
          times: [0, 0.38, 0.46, 0.55, 1],
          ease: "linear",
        }}
        className="absolute bottom-2.5 left-0 h-8 w-8"
      >
        <motion.div
          animate={{ y: [0, -1.5, 0] }}
          transition={{ repeat: Infinity, duration: 0.24, ease: "easeInOut" }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/mario-sprite.png"
            alt="Mario"
            fill
            unoptimized
            sizes="32px"
            className="object-contain [image-rendering:pixelated]"
          />
        </motion.div>
      </motion.div>

      {/* Classic brick ground strip */}
      <div className="absolute inset-x-0 bottom-0 flex h-2.5 gap-[2px]">
        {Array.from({ length: 12 }).map((_, idx) => (
          <span
            key={idx}
            className="h-full flex-1 rounded-[1px] border-t border-mint/40 bg-steel/45 dark:border-mint/25 dark:bg-steel/35"
          />
        ))}
      </div>
    </div>
  );
}

/* 7. Agua Ya! Analytics — Gráfico de barras + curva de tendencia en vivo sin recuadro */
function AnalyticsChartFlair() {
  const bars = [
    { x: 10, heights: [16, 28, 20] },
    { x: 32, heights: [28, 18, 34] },
    { x: 54, heights: [22, 38, 26] },
    { x: 76, heights: [36, 24, 42] },
    { x: 98, heights: [26, 40, 30] },
    { x: 120, heights: [42, 30, 48] },
  ];

  const trendPath =
    "M 16 42 C 26 36, 30 28, 38 30 C 48 32, 52 20, 60 22 C 70 24, 74 16, 82 18 C 92 20, 96 14, 104 16 C 114 18, 118 8, 126 10";

  return (
    <div className="flex items-center justify-center py-1">
      <svg
        width="146"
        height="64"
        viewBox="0 0 146 64"
        fill="none"
        aria-hidden="true"
        className="overflow-visible"
      >
        <defs>
          <linearGradient id="analytics-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C6EBBE" />
            <stop offset="55%" stopColor="#7CA5B8" />
            <stop offset="100%" stopColor="#38369A" />
          </linearGradient>
        </defs>

        {/* Subtle horizontal reference lines */}
        {[14, 30, 46, 58].map((y) => (
          <line
            key={y}
            x1="4"
            y1={y}
            x2="142"
            y2={y}
            stroke="currentColor"
            strokeOpacity={y === 58 ? 0.28 : 0.1}
            strokeWidth="1"
            className="text-steel"
          />
        ))}

        {/* Animated gradient bars */}
        {bars.map((bar, idx) => (
          <motion.rect
            key={bar.x}
            x={bar.x}
            width="12"
            rx="3"
            fill="url(#analytics-bar)"
            fillOpacity="0.85"
            initial={{ y: 58 - bar.heights[0], height: bar.heights[0] }}
            animate={{
              y: bar.heights.map((h) => 58 - h),
              height: bar.heights,
            }}
            transition={{
              repeat: Infinity,
              repeatType: "mirror",
              duration: 2.6,
              delay: idx * 0.18,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Smooth trend curve overlaid above the bars */}
        <motion.path
          d={trendPath}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-navy dark:text-mint"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0.4, 1, 0.85] }}
          transition={{
            repeat: Infinity,
            repeatType: "mirror",
            duration: 3.2,
            ease: "easeInOut",
          }}
        />

        {/* Live pulsing peak dot */}
        <motion.circle
          cx="126"
          cy="10"
          r="3.2"
          animate={{ scale: [1, 1.45, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="fill-primary stroke-surface"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

/* 8. Agua Ya! Control Plane — Red de 5 nodos con radar y paquetes bidireccionales */
function ControlPlaneNetworkFlair() {
  const satellites = [
    { id: "n1", x: 18, y: 14, delay: 0 },
    { id: "n2", x: 130, y: 14, delay: 0.55 },
    { id: "n3", x: 18, y: 54, delay: 1.1 },
    { id: "n4", x: 130, y: 54, delay: 1.65 },
  ];

  const cx = 74;
  const cy = 34;

  return (
    <div className="flex items-center justify-center py-1">
      <svg
        width="148"
        height="68"
        viewBox="0 0 148 68"
        fill="none"
        aria-hidden="true"
        className="overflow-visible"
      >
        {/* Expanding radar ring from central Control Plane */}
        <motion.circle
          cx={cx}
          cy={cy}
          r="18"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-sage dark:text-mint"
          initial={{ scale: 0.5, opacity: 0.7 }}
          animate={{ scale: [0.5, 1.85], opacity: [0.65, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2.6,
            ease: "easeOut",
          }}
        />

        {/* Connections + bidirectional light packets */}
        {satellites.map((node) => {
          const path = `M ${cx} ${cy} L ${node.x} ${node.y} L ${cx} ${cy}`;
          return (
            <g key={node.id}>
              <line
                x1={cx}
                y1={cy}
                x2={node.x}
                y2={node.y}
                stroke="currentColor"
                strokeOpacity="0.3"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                className="text-steel"
              />
              {/* Glowing packet traveling along exact link */}
              <circle r="2.6" className="fill-indigo dark:fill-mint">
                <animateMotion
                  dur="2.4s"
                  begin={`${node.delay}s`}
                  repeatCount="indefinite"
                  path={path}
                />
              </circle>
              {/* Satellite app node */}
              <circle
                cx={node.x}
                cy={node.y}
                r="6"
                className="fill-surface stroke-steel"
                strokeWidth="1.6"
              />
              <motion.circle
                cx={node.x}
                cy={node.y}
                r="2.4"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.4,
                  delay: node.delay,
                }}
                className="fill-accent"
              />
            </g>
          );
        })}

        {/* Central Control Plane hub */}
        <circle
          cx={cx}
          cy={cy}
          r="11"
          className="fill-mint/45 stroke-indigo dark:fill-indigo/75 dark:stroke-mint"
          strokeWidth="1.6"
        />
        <motion.circle
          cx={cx}
          cy={cy}
          r="4.2"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="fill-primary"
        />
      </svg>
    </div>
  );
}
