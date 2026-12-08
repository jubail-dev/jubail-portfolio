
"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

/* ═══════════════════════════════════════════════════════
   ORGANIC FIELD — PREMIUM EDITION
   Architectural elegance × Organic movement
   Emerald × Sage × Champagne
═══════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────
   GLOBAL CONFIGURATION
───────────────────────────────────────────── */

const ambientTransition = {
  duration: 24,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

type ButterflyColor = "emerald" | "sage" | "champagne";

type ButterflyConfig = {
  id: number;
  size: number;
  duration: number;
  delay: number;
  color: ButterflyColor;
  opacity: number;
  left: string[];
  top: string[];
  rotation: number[];
  floatDuration: number;
};

/* ─────────────────────────────────────────────
   AMBIENT LIGHT
───────────────────────────────────────────── */

function AmbientLight({ reduced }: { reduced: boolean }) {
  return (
    <>
      {/* Main atmospheric light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_48%_12%,rgba(255,253,249,.96),transparent_65%)]" />

      {/* Emerald illumination */}
      <motion.div
        className="absolute -left-[18%] -top-[25%] h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(22,131,95,.11),rgba(167,185,172,.08)_42%,transparent_72%)] blur-3xl"
        animate={
          reduced
            ? undefined
            : {
                x: [0, 28, -12, 0],
                y: [0, 20, -8, 0],
                scale: [1, 1.09, 0.97, 1],
              }
        }
        transition={ambientTransition}
      />

      {/* Champagne illumination */}
      <motion.div
        className="absolute -right-[18%] top-[2%] h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(228,214,180,.24),rgba(167,185,172,.12)_45%,transparent_72%)] blur-3xl"
        animate={
          reduced
            ? undefined
            : {
                x: [0, -28, 12, 0],
                y: [0, 22, -10, 0],
                scale: [1, 1.07, 0.96, 1],
              }
        }
        transition={{
          ...ambientTransition,
          duration: 31,
          delay: 2,
        }}
      />

      {/* Subtle lower atmospheric light */}
      <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-b from-transparent to-[rgba(167,185,172,0.09)]" />

      {/* Central soft illumination */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(255,255,255,.24),transparent_65%)]" />
    </>
  );
}

/* ─────────────────────────────────────────────
   TECHNICAL GRID
───────────────────────────────────────────── */

function TechnicalGrid() {
  return (
    <>
      {/* Architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(83,96,90,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(83,96,90,.16) 1px,transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage:
            "linear-gradient(to bottom,transparent,black 20%,black 75%,transparent)",
        }}
      />

      {/* Fine-grain texture */}
      <div
        className="absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(23,32,28,.6) .6px,transparent .6px)",
          backgroundSize: "5px 5px",
        }}
      />

      {/* Technical horizontal accents */}
      <div className="absolute left-[7%] top-[24%] hidden h-px w-24 bg-gradient-to-r from-primary/35 to-transparent lg:block" />

      <div className="absolute right-[7%] top-[28%] hidden h-px w-32 bg-gradient-to-l from-primary/30 to-transparent lg:block" />

      {/* Central axis */}
      <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/[0.07] to-transparent lg:block" />

      {/* Corner registration marks */}
      <div className="absolute left-[4%] top-[12%] hidden h-3 w-3 border-l border-t border-primary/20 lg:block" />

      <div className="absolute right-[4%] top-[12%] hidden h-3 w-3 border-r border-t border-primary/20 lg:block" />

      <div className="absolute bottom-[12%] left-[4%] hidden h-3 w-3 border-b border-l border-primary/20 lg:block" />

      <div className="absolute bottom-[12%] right-[4%] hidden h-3 w-3 border-b border-r border-primary/20 lg:block" />
    </>
  );
}

/* ─────────────────────────────────────────────
   ARCHITECTURAL DRAWING
───────────────────────────────────────────── */

function ArchitecturalDrawing({ reduced }: { reduced: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Architectural arch */}
      <svg
        className="absolute right-[-13%] top-[-9%] h-[115%] w-[75%] opacity-[0.32]"
        viewBox="0 0 900 1000"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M110 1000V420C110 170 260 45 450 45C640 45 790 170 790 420V1000"
          stroke="rgba(17,107,74,0.32)"
          strokeWidth="1.2"
        />

        <path
          d="M145 1000V430C145 205 270 85 450 85C630 85 755 205 755 430V1000"
          stroke="rgba(228,214,180,0.9)"
          strokeWidth="1"
        />

        <path
          d="M180 1000V440C180 240 300 125 450 125C600 125 720 240 720 440V1000"
          stroke="rgba(17,107,74,0.16)"
          strokeWidth="1"
        />

        <path
          d="M450 45V1000"
          stroke="rgba(17,107,74,0.08)"
          strokeDasharray="5 9"
        />

        <path d="M110 640H790" stroke="rgba(17,107,74,0.12)" />
        <path d="M110 700H790" stroke="rgba(17,107,74,0.08)" />

        {/* Upper architectural detailing */}
        <path
          d="M300 125C340 95 390 80 450 80C510 80 560 95 600 125"
          stroke="rgba(198,168,117,0.35)"
        />

        <circle cx="450" cy="45" r="3" fill="#C6A875" opacity=".65" />
      </svg>

      {/* Organic landscape curves */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.22]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M0 710C280 620 430 650 720 740C1010 830 1200 790 1440 650"
          stroke="rgba(17,107,74,0.22)"
        />

        <path
          d="M0 745C280 655 430 685 720 775C1010 865 1200 825 1440 685"
          stroke="rgba(228,214,180,0.7)"
        />

        <path
          d="M0 780C280 690 430 720 720 810C1010 900 1200 860 1440 720"
          stroke="rgba(17,107,74,0.12)"
        />

        <path
          d="M0 815C300 735 470 760 720 840C1010 920 1220 890 1440 760"
          stroke="rgba(198,168,117,0.14)"
        />
      </svg>

      {/* Architectural orbit */}
      <motion.div
        className="absolute right-[4%] top-[15%] h-[min(56vw,620px)] w-[min(56vw,620px)] rounded-full border border-primary/[0.12]"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{
          duration: 150,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {/* Orbit marker */}
        <div className="absolute left-[15%] top-[19%] h-1.5 w-1.5 rounded-full bg-[#C6A875] shadow-[0_0_14px_rgba(198,168,117,.5)]" />
      </motion.div>

      <div className="absolute right-[8%] top-[20%] h-[min(48vw,530px)] w-[min(48vw,530px)] rounded-full border border-[#E4D6B4]/60" />

      <div className="absolute right-[13%] top-[25%] h-[min(40vw,440px)] w-[min(40vw,440px)] rounded-full border border-primary/[0.07]" />

      {/* Architectural markers */}
      <div className="absolute right-[19%] top-[19%] h-2 w-2 rounded-full bg-[#C6A875] shadow-[0_0_18px_rgba(198,168,117,.55)]" />

      <div className="absolute right-[8%] top-[59%] h-1.5 w-1.5 rounded-full bg-primary/50" />

      <div className="absolute right-[37%] top-[12%] h-1.5 w-1.5 rounded-full border border-primary/40" />
    </div>
  );
}

/* ─────────────────────────────────────────────
   BUTTERFLY FLIGHT CONFIGURATION
   12 independent flight paths
───────────────────────────────────────────── */

const butterflies: ButterflyConfig[] = [
  {
    id: 1,
    size: 42,
    duration: 29,
    floatDuration: 5.5,
    delay: 0,
    color: "emerald",
    opacity: 0.85,
    left: ["3%", "25%", "58%", "88%", "65%", "30%", "3%"],
    top: ["12%", "5%", "18%", "42%", "76%", "90%", "12%"],
    rotation: [0, 12, -8, 15, -12, 5, 0],
  },
  {
    id: 2,
    size: 30,
    duration: 24,
    floatDuration: 4.8,
    delay: 2,
    color: "champagne",
    opacity: 0.8,
    left: ["92%", "72%", "42%", "8%", "26%", "70%", "92%"],
    top: ["15%", "32%", "10%", "30%", "72%", "85%", "15%"],
    rotation: [0, -15, 10, -12, 15, -8, 0],
  },
  {
    id: 3,
    size: 52,
    duration: 36,
    floatDuration: 6.2,
    delay: 1,
    color: "sage",
    opacity: 0.78,
    left: ["8%", "30%", "70%", "94%", "72%", "35%", "8%"],
    top: ["85%", "58%", "28%", "65%", "92%", "75%", "85%"],
    rotation: [0, 18, -12, 10, -16, 8, 0],
  },
  {
    id: 4,
    size: 34,
    duration: 26,
    floatDuration: 4.9,
    delay: 4,
    color: "emerald",
    opacity: 0.8,
    left: ["48%", "78%", "92%", "58%", "18%", "5%", "48%"],
    top: ["94%", "68%", "22%", "5%", "24%", "70%", "94%"],
    rotation: [0, -10, 16, -14, 12, -8, 0],
  },
  {
    id: 5,
    size: 24,
    duration: 22,
    floatDuration: 4.2,
    delay: 3,
    color: "champagne",
    opacity: 0.9,
    left: ["18%", "48%", "82%", "65%", "30%", "4%", "18%"],
    top: ["32%", "8%", "25%", "62%", "88%", "60%", "32%"],
    rotation: [0, 14, -10, 12, -15, 8, 0],
  },
  {
    id: 6,
    size: 46,
    duration: 33,
    floatDuration: 5.8,
    delay: 1.5,
    color: "sage",
    opacity: 0.75,
    left: ["95%", "68%", "35%", "4%", "24%", "70%", "95%"],
    top: ["50%", "15%", "5%", "38%", "82%", "90%", "50%"],
    rotation: [0, -12, 16, -10, 14, -8, 0],
  },
  {
    id: 7,
    size: 28,
    duration: 25,
    floatDuration: 4.6,
    delay: 5,
    color: "emerald",
    opacity: 0.86,
    left: ["5%", "35%", "65%", "90%", "60%", "22%", "5%"],
    top: ["55%", "85%", "72%", "30%", "8%", "18%", "55%"],
    rotation: [0, 10, -14, 12, -8, 15, 0],
  },
  {
    id: 8,
    size: 38,
    duration: 31,
    floatDuration: 5.4,
    delay: 2.5,
    color: "champagne",
    opacity: 0.8,
    left: ["85%", "52%", "12%", "5%", "42%", "80%", "85%"],
    top: ["82%", "60%", "30%", "8%", "5%", "40%", "82%"],
    rotation: [0, -14, 12, -8, 16, -12, 0],
  },
  {
    id: 9,
    size: 22,
    duration: 23,
    floatDuration: 4.3,
    delay: 6,
    color: "sage",
    opacity: 0.9,
    left: ["32%", "8%", "18%", "55%", "92%", "75%", "32%"],
    top: ["5%", "32%", "68%", "92%", "65%", "18%", "5%"],
    rotation: [0, 12, -10, 14, -12, 8, 0],
  },
  {
    id: 10,
    size: 48,
    duration: 35,
    floatDuration: 6,
    delay: 3.5,
    color: "emerald",
    opacity: 0.76,
    left: ["60%", "90%", "72%", "35%", "5%", "28%", "60%"],
    top: ["5%", "28%", "72%", "92%", "60%", "20%", "5%"],
    rotation: [0, -12, 15, -10, 12, -8, 0],
  },
  {
    id: 11,
    size: 26,
    duration: 21,
    floatDuration: 4.1,
    delay: 4.5,
    color: "champagne",
    opacity: 0.88,
    left: ["12%", "42%", "76%", "94%", "58%", "20%", "12%"],
    top: ["72%", "45%", "5%", "48%", "88%", "95%", "72%"],
    rotation: [0, 15, -12, 8, -14, 10, 0],
  },
  {
    id: 12,
    size: 36,
    duration: 28,
    floatDuration: 5.1,
    delay: 7,
    color: "sage",
    opacity: 0.82,
    left: ["75%", "42%", "8%", "25%", "65%", "95%", "75%"],
    top: ["35%", "12%", "42%", "82%", "95%", "62%", "35%"],
    rotation: [0, -10, 14, -12, 8, -15, 0],
  },
];

/* ─────────────────────────────────────────────
   WING COLOR PALETTES
───────────────────────────────────────────── */

const wingColors = {
  emerald: {
    primary: "rgba(22,131,95,0.34)",
    secondary: "rgba(167,185,172,0.56)",
    edge: "rgba(17,107,74,0.52)",
    vein: "rgba(255,255,255,0.65)",
    glow: "rgba(22,131,95,0.18)",
  },

  sage: {
    primary: "rgba(167,185,172,0.55)",
    secondary: "rgba(223,233,223,0.82)",
    edge: "rgba(83,96,90,0.42)",
    vein: "rgba(255,255,255,0.75)",
    glow: "rgba(167,185,172,0.22)",
  },

  champagne: {
    primary: "rgba(228,214,180,0.68)",
    secondary: "rgba(255,253,249,0.88)",
    edge: "rgba(198,168,117,0.55)",
    vein: "rgba(255,255,255,0.82)",
    glow: "rgba(228,214,180,0.22)",
  },
};

/* ─────────────────────────────────────────────
   BUTTERFLY SVG ARTWORK
   Unique SVG identifiers per butterfly
───────────────────────────────────────────── */

function ButterflyArtwork({
  color,
  reduced,
  duration,
  id,
}: {
  color: ButterflyColor;
  reduced: boolean;
  duration: number;
  id: number;
}) {
  const palette = wingColors[color];

  // Avoid duplicate SVG gradient/filter IDs.
  const reactId = useId();
  const uniqueId = `butterfly-${id}-${reactId.replace(/:/g, "")}`;

  const wingGradient = `${uniqueId}-wing`;
  const shineGradient = `${uniqueId}-shine`;
  const glowFilter = `${uniqueId}-glow`;

  const wingAnimation = reduced
    ? undefined
    : {
        scaleX: [1, 0.22, 1, 0.22, 1],
      };

  const wingTransition = {
    duration: duration * 0.22,
    repeat: Infinity,
    ease: "easeInOut" as const,
  };

  return (
    <svg
      viewBox="0 0 120 100"
      width="100%"
      height="100%"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient
          id={wingGradient}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stopColor={palette.secondary} />
          <stop offset="48%" stopColor={palette.primary} />
          <stop offset="100%" stopColor={palette.edge} />
        </linearGradient>

        <radialGradient
          id={shineGradient}
          cx="30%"
          cy="25%"
          r="80%"
        >
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop
            offset="50%"
            stopColor={palette.secondary}
            stopOpacity="0.4"
          />
          <stop
            offset="100%"
            stopColor={palette.primary}
            stopOpacity="0.05"
          />
        </radialGradient>

        <filter
          id={glowFilter}
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Soft wing glow */}
      <ellipse
        cx="60"
        cy="49"
        rx="46"
        ry="31"
        fill={palette.glow}
        filter={`url(#${glowFilter})`}
      />

      {/* LEFT WINGS */}
      <motion.g
        style={{
          transformOrigin: "60px 49px",
          transformBox: "view-box",
        }}
        animate={wingAnimation}
        transition={wingTransition}
      >
        {/* Upper left wing */}
        <path
          d="M56 48C44 27 24 9 10 17C-1 24 6 47 19 57C30 65 43 59 56 52Z"
          fill={`url(#${wingGradient})`}
          stroke={palette.edge}
          strokeWidth="1.1"
        />

        <path
          d="M54 47C42 31 25 19 13 21C17 35 34 47 54 50"
          fill={`url(#${shineGradient})`}
          opacity="0.85"
        />

        {/* Upper wing veins */}
        <path
          d="M54 49C39 37 27 29 11 18M49 49C34 44 23 39 10 29M45 53C31 51 20 47 14 41"
          stroke={palette.vein}
          strokeWidth="0.75"
          opacity="0.75"
        />

        {/* Lower left wing */}
        <path
          d="M55 52C42 56 32 64 28 78C24 91 35 94 46 84C54 76 57 64 58 53Z"
          fill={`url(#${wingGradient})`}
          stroke={palette.edge}
          strokeWidth="1"
        />

        <path
          d="M55 55C45 63 36 75 31 86C42 84 51 70 57 57"
          fill={`url(#${shineGradient})`}
          opacity="0.8"
        />

        <path
          d="M55 53C47 65 41 76 29 86M55 55C49 69 47 80 43 88"
          stroke={palette.vein}
          strokeWidth="0.7"
          opacity="0.7"
        />

        {/* Wing highlights */}
        <circle cx="20" cy="27" r="3" fill="white" opacity="0.45" />
        <circle cx="37" cy="43" r="1.7" fill="white" opacity="0.65" />
        <circle cx="37" cy="76" r="2" fill="white" opacity="0.45" />
      </motion.g>

      {/* RIGHT WINGS */}
      <motion.g
        style={{
          transformOrigin: "60px 49px",
          transformBox: "view-box",
        }}
        animate={wingAnimation}
        transition={{
          ...wingTransition,
          delay: 0.04,
        }}
      >
        {/* Upper right wing */}
        <path
          d="M64 48C76 27 96 9 110 17C121 24 114 47 101 57C90 65 77 59 64 52Z"
          fill={`url(#${wingGradient})`}
          stroke={palette.edge}
          strokeWidth="1.1"
        />

        <path
          d="M66 47C78 31 95 19 107 21C103 35 86 47 66 50"
          fill={`url(#${shineGradient})`}
          opacity="0.85"
        />

        {/* Upper right wing veins */}
        <path
          d="M66 49C81 37 93 29 109 18M71 49C86 44 97 39 110 29M75 53C89 51 100 47 106 41"
          stroke={palette.vein}
          strokeWidth="0.75"
          opacity="0.75"
        />

        {/* Lower right wing */}
        <path
          d="M65 52C78 56 88 64 92 78C96 91 85 94 74 84C66 76 63 64 62 53Z"
          fill={`url(#${wingGradient})`}
          stroke={palette.edge}
          strokeWidth="1"
        />

        <path
          d="M65 55C75 63 84 75 89 86C78 84 69 70 63 57"
          fill={`url(#${shineGradient})`}
          opacity="0.8"
        />

        <path
          d="M65 53C73 65 79 76 91 86M65 55C71 69 73 80 77 88"
          stroke={palette.vein}
          strokeWidth="0.7"
          opacity="0.7"
        />

        {/* Wing highlights */}
        <circle cx="100" cy="27" r="3" fill="white" opacity="0.45" />
        <circle cx="83" cy="43" r="1.7" fill="white" opacity="0.65" />
        <circle cx="83" cy="76" r="2" fill="white" opacity="0.45" />
      </motion.g>

      {/* Butterfly body */}
      <ellipse
        cx="60"
        cy="51"
        rx="2.8"
        ry="18"
        fill="#526B5D"
      />

      <ellipse
        cx="59"
        cy="45"
        rx="1.3"
        ry="10"
        fill="#FFFFFF"
        opacity="0.55"
      />

      <circle cx="60" cy="31" r="3.1" fill="#526B5D" />

      {/* Antennae */}
      <path
        d="M59 30C53 21 49 17 44 16M61 30C67 21 71 17 76 16"
        stroke="#526B5D"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      <circle cx="44" cy="16" r="1.5" fill={palette.edge} />
      <circle cx="76" cy="16" r="1.5" fill={palette.edge} />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   FLYING BUTTERFLY
   Independent movement and floating animation
───────────────────────────────────────────── */

function FlyingButterfly({
  butterfly,
  reduced,
}: {
  butterfly: ButterflyConfig;
  reduced: boolean;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute left-0 top-0 z-[2]"
      initial={false}
      style={{
        width: butterfly.size,
        height: butterfly.size * 0.84,
        left: butterfly.left[0],
        top: butterfly.top[0],
        opacity: butterfly.opacity,
        willChange: reduced ? "auto" : "left, top",
      }}
      animate={
        reduced
          ? undefined
          : {
              left: butterfly.left,
              top: butterfly.top,
            }
      }
      transition={{
        duration: butterfly.duration,
        delay: butterfly.delay,
        repeat: Infinity,
        ease: "easeInOut",
        times: [0, 0.166, 0.333, 0.5, 0.666, 0.833, 1],
      }}
    >
      {/* Flight direction and gentle floating */}
      <motion.div
        className="h-full w-full"
        animate={
          reduced
            ? undefined
            : {
                rotate: butterfly.rotation,
                y: [0, -9, 5, -6, 0],
              }
        }
        transition={{
          duration: butterfly.floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: butterfly.delay,
        }}
      >
        <ButterflyArtwork
          id={butterfly.id}
          color={butterfly.color}
          reduced={reduced}
          duration={butterfly.duration}
        />
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   FLOATING BUTTERFLY FIELD
───────────────────────────────────────────── */

function FloatingAccents({ reduced }: { reduced: boolean }) {
  return (
    <>
      {butterflies.map((butterfly) => (
        <FlyingButterfly
          key={butterfly.id}
          butterfly={butterfly}
          reduced={reduced}
        />
      ))}
    </>
  );
}

/* ─────────────────────────────────────────────
   SIGNATURE DETAILS
───────────────────────────────────────────── */

function SignatureDetails() {
  return (
    <>
      {/* Left signature */}
      <div className="absolute left-[5%] top-[19%] hidden lg:block">
        <span className="font-mono text-[8px] tracking-[0.35em] text-primary/35">
          J / PORTFOLIO
        </span>

        <div className="mt-3 h-14 w-px bg-gradient-to-b from-primary/30 to-transparent" />
      </div>

      {/* Right signature */}
      <div className="absolute bottom-[13%] right-[6%] hidden text-right lg:block">
        <span className="font-mono text-[8px] tracking-[0.3em] text-primary/35">
          DESIGN / ENGINEERING
        </span>

        <div className="ml-auto mt-3 h-px w-24 bg-gradient-to-l from-primary/30 to-transparent" />
      </div>

      {/* Bottom signature line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />

      {/* Small decorative coordinates */}
      <div className="absolute bottom-[7%] left-[7%] hidden font-mono text-[7px] tracking-[0.25em] text-primary/25 lg:block">
        24°14&apos;N — 89°55&apos;E
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   CINEMATIC VIGNETTE
───────────────────────────────────────────── */

function CinematicFinish() {
  return (
    <>
      {/* Soft cinematic vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_42%,rgba(247,245,239,.35)_100%)]" />

      {/* Top light */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/40 to-transparent" />

      {/* Fine bottom illumination */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/20 to-transparent" />
    </>
  );
}

/* ─────────────────────────────────────────────
   MAIN ORGANIC FIELD
───────────────────────────────────────────── */

export function OrganicField() {
  const reduced = useReducedMotion() ?? false;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 isolate overflow-hidden"
    >
      {/* Layer 01 — Ambient atmosphere */}
      <AmbientLight reduced={reduced} />

      {/* Layer 02 — Technical grid */}
      <TechnicalGrid />

      {/* Layer 03 — Architectural geometry */}
      <ArchitecturalDrawing reduced={reduced} />

      {/* Layer 04 — Organic butterfly movement */}
      <FloatingAccents reduced={reduced} />

      {/* Layer 05 — Personal signature */}
      <SignatureDetails />

      {/* Layer 06 — Cinematic finishing */}
      <CinematicFinish />
    </div>
  );
}

export { OrganicField as ArchitecturalField };
