"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./monolog.module.css";

const menuItems = [
  { number: "01", label: "About", href: "#about", modal: true },
  { number: "02", label: "Approach", href: "#approach" },
  { number: "03", label: "Work", href: "#work" },
  { number: "04", label: "Services", href: "#services" },
  { number: "05", label: "Methodology", href: "#process" },
  { number: "06", label: "Contact", href: "mailto:hola@raulyslas.com" },
];

const heroStats = [
  {
    value: "20+",
    label: "years connecting product, research, creative direction, brand, and delivery",
  },
  {
    value: "Product lead",
    label: "research, design thinking, product strategy, systems, and team direction",
  },
  {
    value: "AI / GenAI",
    label: "complex products carried from early ambiguity to usable proof",
  },
  {
    value: "Hands-on",
    label: "flows, interfaces, prototypes, visual craft, and front-end build",
  },
];

const workStories = [
  {
    number: "01/03",
    name: "Sanofi",
    type: "Enterprise AI / Healthcare",
    title: "Trust-first AI experiences inside complex healthcare systems.",
    body: "Design leadership for regulated teams where adoption, governance, usefulness, and confidence need to become one coherent product experience.",
    proof: "AI-ready",
    proofText: "Product direction for enterprise healthcare teams moving from ambition to adoption.",
    image: "/assets/elya-cover.jpg",
  },
  {
    number: "02/03",
    name: "Iterel",
    type: "AI venture system / Product build",
    title: "A product-led operating model for turning ambition into software.",
    body: "Strategy, brand, interface direction, and AI-assisted production brought into one buildable system for a venture studio context.",
    proof: "Buildable",
    proofText: "A venture story, interface system, and working proof shaped as one product language.",
    image: "/assets/ignicion-cover.jpg",
  },
  {
    number: "03/03",
    name: "Cogniself",
    type: "AI product / Self-knowledge",
    title: "From assessment logic to a guided experience people can trust.",
    body: "Product strategy, experience design, and prototype craft for an AI-guided personal insight product that needs clarity before intelligence.",
    proof: "Prototype",
    proofText: "Assessment logic turned into a guided AI experience with clearer trust moments.",
    image: "/assets/grulani-cover.jpeg",
  },
];

const signals = [
  "Sanofi",
  "WANDR",
  "Supplr",
  "NN/g Certified",
  "Miami Ad School",
  "Impactadora",
  "Flock Isobar",
  "20+ countries",
  "McCann",
  "JWT",
  "Independent",
];

const experienceRows = [
  {
    name: "Sanofi",
    detail: "Enterprise healthcare / global UX and GenAI design leadership",
  },
  {
    name: "WANDR",
    detail: "Product strategy / UX research / distributed design leadership",
  },
  {
    name: "Supplr",
    detail: "Product and creative direction / venture building",
  },
  {
    name: "Miami Ad School",
    detail: "Creativity teaching / methods / critique culture",
  },
  {
    name: "Impactadora",
    detail: "Co-founder / design thinking / user research / strategic design / business development",
  },
  {
    name: "Flock Isobar",
    detail: "Creative art direction / communication / innovation / Nike, Coca-Cola, Burger King, Domino’s",
  },
  {
    name: "Music",
    detail: "Electronic music production / independent labels / live performance in 20+ countries",
  },
  {
    name: "McCann",
    detail: "Integrated advertising and brand systems",
  },
  {
    name: "JWT",
    detail: "Creative direction / campaign thinking",
  },
  {
    name: "Independent",
    detail: "Complex product, brand, and digital delivery",
  },
];

const principles = [
  {
    title: "Listen",
    body: "Read the room, the business pressure, the product logic, and the human signal underneath the brief.",
  },
  {
    title: "Frame",
    body: "Turn scattered ambition into a direction leaders, designers, engineers, and users can understand.",
  },
  {
    title: "Obsess",
    body: "Push hierarchy, behavior, language, interface rhythm, and visual craft until the work earns trust.",
  },
  {
    title: "Build",
    body: "Stay close enough to implementation to make ideas testable, not just presentable.",
  },
];

const brandMarks = [
  { name: "Coca-Cola", src: "/assets/brand-logos/coca-cola.svg" },
  { name: "United Nations", src: "/assets/brand-logos/united-nations.svg" },
  { name: "Audi", src: "/assets/brand-logos/audi.svg" },
  { name: "Starbucks", src: "/assets/brand-logos/starbucks.svg" },
  { name: "WWF", src: "/assets/brand-logos/wwf.svg" },
  { name: "Uber", src: "/assets/brand-logos/uber.svg" },
  { name: "Airbnb", src: "/assets/brand-logos/airbnb.svg" },
  { name: "American Express", src: "/assets/brand-logos/american-express.svg" },
  { name: "Sony", src: "/assets/brand-logos/sony.svg" },
  { name: "Paramount", src: "/assets/brand-logos/paramount.svg" },
  { name: "Burger King", src: "/assets/brand-logos/burger-king.svg" },
  { name: "Nike", src: "/assets/brand-logos/nike.svg" },
];

const problemRows = [
  {
    label: "Connect",
    text: "Bring business, product, design, research, engineering, and AI into one direction a team can act on.",
  },
  {
    label: "Ground",
    text: "Use research, design thinking, systems thinking, and testing to make decisions around people rather than assumptions.",
  },
  {
    label: "Deliver",
    text: "Stay close to craft and implementation until the direction exists as a usable, buildable product.",
  },
];

const services = [
  {
    number: "01",
    title: "Product Strategy",
    body: "Clarify the product logic, user value, decision path, AI opportunity, and strategic story before the team makes screens.",
  },
  {
    number: "02",
    title: "Visual Identity",
    body: "Shape a visual system that gives the product credibility, presence, and a recognizable point of view.",
  },
  {
    number: "03",
    title: "Website Strategy",
    body: "Turn the product, offer, proof, and positioning into a homepage or narrative system that can convert senior audiences.",
  },
  {
    number: "04",
    title: "Interface Design",
    body: "Design flows, IA, interaction patterns, product copy, and moments of trust for complex digital products.",
  },
  {
    number: "05",
    title: "Prototype Development",
    body: "Build functional proof with front-end craft, AI-assisted workflows, and enough real behavior to validate direction.",
  },
  {
    number: "06",
    title: "AI Interaction Direction",
    body: "Define where AI belongs, how it behaves, what it should explain, and how the user keeps control.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand the system",
    body: "Read the organization and the user reality together: people, evidence, constraints, product maturity, business pressure, and what can actually move.",
  },
  {
    number: "02",
    title: "Align the direction",
    body: "Frame the right problem and use the appropriate mix of research, design thinking, facilitation, strategy, and systems work to create shared direction.",
  },
  {
    number: "03",
    title: "Make, test, deliver",
    body: "Turn direction into flows, interfaces, prototypes, tests, systems, and build-ready details, staying hands-on until the team can ship.",
  },
];

const methodologyStatement =
  "Design thinking is a foundation, not a ceremony. I combine research, systems thinking, facilitation, prototyping, testing, and creative craft, adapting the process to the organization’s maturity and constraints so the team can move and the work can ship.";

const faqs = [
  {
    question: "What kind of opportunity are you open to?",
    answer:
      "For companies, I am interested in design leadership roles where UX, product, technology, and creative craft need to work as one. For freelance, I take on complex product and AI engagements where I can own both direction and delivery.",
  },
  {
    question: "Are you a design leader or a hands-on designer?",
    answer:
      "Both. I lead teams, stakeholders, direction, and quality, while staying close to research, flows, interaction, copy, visual systems, prototypes, and front-end proof.",
  },
  {
    question: "Where does AI fit in your work?",
    answer:
      "AI is product material, not decoration. I help teams define where it belongs, how people interact with it, how trust and control work, and how the concept becomes a usable product.",
  },
];

type HeroBackgroundVariant = "01" | "01-b" | "01-c" | "02" | "03";

const HERO_BACKGROUND_VARIANT: HeroBackgroundVariant = "01";

function HeroBinaryFlow01B({
  useAbstractGlyphs = false,
  logoPlacement = "lower",
}: {
  useAbstractGlyphs?: boolean;
  logoPlacement?: "center" | "lower";
}) {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const backgroundField = backgroundRef.current;
    if (!backgroundField) return;

    let cols = 0;
    let rows = 0;
    let time = 0;
    let frameId = 0;
    let logoMask: boolean[][] = [];
    let rawLogoMask: boolean[][] = [];
    let logoAlphaMap: number[][] = [];
    let distanceMap: number[][] = [];
    let rippleCurrent = new Float32Array(0);
    let ripplePrevious = new Float32Array(0);
    let rippleNext = new Float32Array(0);
    let rippleStepAccumulator = 0;
    let rippleSources: number[] = [];
    let activePulseStartedAt = -1;
    let nextPulseAt = 18;
    let pulsePolarity = 1;
    const pulseSpeed = 0.5;

    const logo = new Image();
    logo.src = "/assets/ryy-signature.svg";

    const measureCell = () => {
      const computed = window.getComputedStyle(backgroundField);
      const fontSize = parseFloat(computed.fontSize) || 12;
      const lineHeight = parseFloat(computed.lineHeight) || fontSize * 0.82;
      const probe = document.createElement("span");

      probe.textContent = "0000000000000000";
      probe.style.fontFamily = computed.fontFamily;
      probe.style.fontSize = computed.fontSize;
      probe.style.fontWeight = computed.fontWeight;
      probe.style.letterSpacing = computed.letterSpacing;
      probe.style.lineHeight = computed.lineHeight;
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      probe.style.whiteSpace = "pre";

      document.body.appendChild(probe);
      const cellWidth = probe.getBoundingClientRect().width / 16;
      document.body.removeChild(probe);

      return {
        width: Math.max(1, cellWidth),
        height: Math.max(1, lineHeight),
        aspect: Math.max(0.45, Math.min(1.1, cellWidth / lineHeight)),
      };
    };

    const emptyMask = () => {
      rawLogoMask = Array.from({ length: rows }, () => Array(cols).fill(false));
      logoMask = Array.from({ length: rows }, () => Array(cols).fill(false));
      logoAlphaMap = Array.from({ length: rows }, () => Array(cols).fill(0));
      distanceMap = Array.from({ length: rows }, () => Array(cols).fill(999));
      rippleCurrent = new Float32Array(cols * rows);
      ripplePrevious = new Float32Array(cols * rows);
      rippleNext = new Float32Array(cols * rows);
      rippleStepAccumulator = 0;
      rippleSources = [];
    };

    const buildDistanceMap = () => {
      const straight = 1;
      const diagonal = 1.42;
      const getDistance = (y: number, x: number) => distanceMap[y]?.[x] ?? 999;

      distanceMap = Array.from({ length: rows }, (_, y) =>
        Array.from({ length: cols }, (_, x) => (logoMask[y]?.[x] ? 0 : 999)),
      );

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const current = distanceMap[y][x];
          distanceMap[y][x] = Math.min(
            current,
            getDistance(y, x - 1) + straight,
            getDistance(y - 1, x) + straight,
            getDistance(y - 1, x - 1) + diagonal,
            getDistance(y - 1, x + 1) + diagonal,
          );
        }
      }

      for (let y = rows - 1; y >= 0; y--) {
        for (let x = cols - 1; x >= 0; x--) {
          const current = distanceMap[y][x];
          distanceMap[y][x] = Math.min(
            current,
            getDistance(y, x + 1) + straight,
            getDistance(y + 1, x) + straight,
            getDistance(y + 1, x + 1) + diagonal,
            getDistance(y + 1, x - 1) + diagonal,
          );
        }
      }
    };

    const buildLogoMask = () => {
      if (!cols || !rows || !logo.complete || !logo.naturalWidth || !logo.naturalHeight) {
        emptyMask();
        return;
      }

      const cell = measureCell();
      const maskCanvas = document.createElement("canvas");
      maskCanvas.width = cols;
      maskCanvas.height = rows;
      const context = maskCanvas.getContext("2d");

      if (!context) {
        emptyMask();
        return;
      }

      const logoAspect = logo.naturalWidth / logo.naturalHeight;
      const isCompact = window.innerWidth < 720;
      let logoWidth = cols * (isCompact ? 0.9 : 0.88);
      let logoHeight = (logoWidth * cell.aspect) / logoAspect;
      const maxLogoHeight = rows * (isCompact ? 0.28 : 0.42);

      if (logoHeight > maxLogoHeight) {
        logoHeight = maxLogoHeight;
        logoWidth = (logoHeight * logoAspect) / cell.aspect;
      }

      const logoX = (cols - logoWidth) / 2;
      const logoCenterY =
        logoPlacement === "center" ? 0.5 : isCompact ? 0.7 : 0.76;
      const logoY = rows * logoCenterY - logoHeight / 2;

      context.clearRect(0, 0, cols, rows);
      context.drawImage(logo, logoX, logoY, logoWidth, logoHeight);

      const pixels = context.getImageData(0, 0, cols, rows).data;
      logoAlphaMap = Array.from({ length: rows }, (_, y) =>
        Array.from({ length: cols }, (_, x) => pixels[(y * cols + x) * 4 + 3] / 255),
      );
      rawLogoMask = Array.from({ length: rows }, (_, y) =>
        Array.from({ length: cols }, (_, x) => logoAlphaMap[y][x] > 0.09),
      );
      logoMask = rawLogoMask.map((row) => [...row]);

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (!rawLogoMask[y][x]) continue;

          for (let offsetY = -1; offsetY <= 1; offsetY++) {
            for (let offsetX = -1; offsetX <= 1; offsetX++) {
              const nextY = y + offsetY;
              const nextX = x + offsetX;

              if (nextY >= 0 && nextY < rows && nextX >= 0 && nextX < cols) {
                logoMask[nextY][nextX] = true;
              }
            }
          }
        }
      }

      buildDistanceMap();

      rippleCurrent = new Float32Array(cols * rows);
      ripplePrevious = new Float32Array(cols * rows);
      rippleNext = new Float32Array(cols * rows);
      rippleSources = [];
      activePulseStartedAt = -1;
      nextPulseAt = time + 32;

      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          if (!rawLogoMask[y]?.[x]) continue;

          const isEdge =
            !rawLogoMask[y - 1]?.[x] ||
            !rawLogoMask[y + 1]?.[x] ||
            !rawLogoMask[y]?.[x - 1] ||
            !rawLogoMask[y]?.[x + 1];

          if (isEdge) rippleSources.push(y * cols + x);
        }
      }
    };

    const resize = () => {
      const cell = measureCell();

      cols = Math.max(72, Math.min(280, Math.ceil(window.innerWidth / cell.width) + 18));
      rows = Math.max(48, Math.min(160, Math.ceil(window.innerHeight / cell.height) + 14));
      buildLogoMask();
    };

    const hash = (x: number, y: number, seed: number) => {
      const value = Math.sin(x * 12.9898 + y * 78.233 + seed * 0.021) * 43758.5453;
      return value - Math.floor(value);
    };

    const symbols = ["&", "%", "$", "œ", "@"];
    const pickAbstractGlyph = (x: number, y: number, seed: number) => {
      const glyphType = hash(x, y, seed);

      if (glyphType < 0.56) {
        return symbols[Math.floor(hash(x + 17, y - 11, seed) * symbols.length)];
      }

      return String.fromCharCode(65 + Math.floor(hash(x - 23, y + 19, seed) * 26));
    };

    const pickQuietGlyph = (x: number, y: number, seed: number) => {
      const quietValue = hash(x + 31, y - 29, seed);

      if (quietValue < 0.78) return " ";
      if (quietValue < 0.95) return ".";
      if (quietValue < 0.99) return "-";
      return symbols[Math.floor(hash(x - 13, y + 7, seed) * symbols.length)];
    };

    const updateRippleField = (waveReach: number) => {
      if (!useAbstractGlyphs || rippleCurrent.length !== cols * rows || !rippleSources.length) {
        return;
      }

      if (time >= nextPulseAt) {
        activePulseStartedAt = time;
        nextPulseAt = time + 360 + Math.floor(hash(time, rippleSources.length, 41) * 180);
      }

      const pulseAge = time - activePulseStartedAt;

      rippleStepAccumulator += pulseSpeed;
      if (rippleStepAccumulator < 1) return;
      rippleStepAccumulator -= 1;

      if (activePulseStartedAt >= 0 && pulseAge >= 0 && pulseAge < 26) {
        const impulse = Math.sin((pulseAge / 26) * Math.PI) * 0.016 * pulsePolarity;

        for (const sourceIndex of rippleSources) {
          rippleCurrent[sourceIndex] += impulse;
        }
      }

      rippleNext.fill(0);

      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const index = y * cols + x;
          const center = rippleCurrent[index];
          const laplacian =
            rippleCurrent[index - 1] +
            rippleCurrent[index + 1] +
            rippleCurrent[index - cols] +
            rippleCurrent[index + cols] -
            center * 4;
          const logoDistance = distanceMap[y]?.[x] ?? waveReach;
          const travel = Math.min(1, logoDistance / waveReach);
          const speedSquared = 0.055 * (1 - travel * 0.78);
          const damping = 0.992 - travel * 0.02;
          const nextValue =
            (center * 2 - ripplePrevious[index] + laplacian * speedSquared) * damping;

          rippleNext[index] = Math.max(-1.8, Math.min(1.8, nextValue));
        }
      }

      const reusableField = ripplePrevious;
      ripplePrevious = rippleCurrent;
      rippleCurrent = rippleNext;
      rippleNext = reusableField;
    };

    const render = () => {
      const backgroundRows: string[] = [];
      const waveReach = Math.max(18, Math.hypot(cols, rows) * 0.58);
      const pondAge = activePulseStartedAt < 0 ? -1 : time - activePulseStartedAt;
      const pondProgress =
        pondAge < 0 ? -1 : Math.max(0, Math.min(1, pondAge / 330));
      const pondRadius =
        pondProgress < 0
          ? -1
          : waveReach * (1 - Math.pow(1 - pondProgress, 1.65));
      const pondWidth =
        pondProgress < 0 ? 0 : 0.8 + Math.pow(1 - pondProgress, 1.2) * 2.6;
      updateRippleField(waveReach);

      for (let y = 0; y < rows; y++) {
        let backgroundRow = "";

        for (let x = 0; x < cols; x++) {
          const dx = x - cols / 2;
          const dy = y - rows / 2;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const logoDistance = distanceMap[y]?.[x] ?? 999;

          if (logoMask[y]?.[x] && !useAbstractGlyphs) {
            const logoPulse = hash(x, y, Math.floor(time / 16));
            backgroundRow += logoPulse > 0.88 ? "1" : "0";
            continue;
          }

          if (useAbstractGlyphs) {
            const travel = Math.min(1, logoDistance / waveReach);
            const rippleValue = rippleCurrent[y * cols + x] ?? 0;
            const rippleCrest = Math.max(0, rippleValue);
            const cellCadence = 72 + Math.floor(hash(x, y, 19) * 42);
            const fieldSeed = Math.floor(
              (time + hash(x, y, 7) * cellCadence) / cellCadence,
            );
            const visibilityThreshold = 0.002 + travel * 0.0025;
            const physicalRippleActivity = Math.max(
              0,
              Math.min(0.42, (rippleCrest - visibilityThreshold) * 14),
            );
            const pondWarp =
              pondProgress < 0
                ? 0
                : (Math.sin(x * 0.052 + time * 0.0024) * 1.7 +
                    Math.sin(y * 0.069 - time * 0.0018) * 1.25 +
                    Math.sin((x + y) * 0.027) * 0.7) *
                  (1 - pondProgress * 0.45);
            const pondDistance =
              pondProgress < 0
                ? 999
                : Math.abs(logoDistance + pondWarp - pondRadius);
            const pondActivity =
              pondProgress < 0
                ? 0
                : Math.exp(
                    -(pondDistance * pondDistance) / (2 * pondWidth * pondWidth),
                  ) *
                  (0.38 - pondProgress * 0.12);
            const rippleActivity = Math.max(
              physicalRippleActivity,
              pondActivity,
            );
            const logoAlpha = logoAlphaMap[y]?.[x] ?? 0;
            const edgeInfluence = Math.max(0, 1 - logoDistance / 6);
            const logoActivity = Math.min(
              0.92,
              logoAlpha * 0.88 + (1 - logoAlpha) * edgeInfluence * 0.22,
            );
            const activity = Math.max(logoActivity, rippleActivity);
            const activityGate = hash(x - 9, y + 21, fieldSeed + 37);

            backgroundRow +=
              activityGate < activity
                ? pickAbstractGlyph(x, y, fieldSeed)
                : pickQuietGlyph(x, y, fieldSeed);
            continue;
          }

          const warp =
            Math.sin(x * 0.12 + time * 0.014) * 2.2 +
            Math.sin(y * 0.09 - time * 0.012) * 1.8;
          const contourDistance = logoDistance + warp;
          const contour = Math.sin(contourDistance * 0.46 - time * 0.052);
          const secondaryContour = Math.sin(contourDistance * 0.21 - time * 0.026);
          const nearLogo = Math.max(
            0,
            1 - logoDistance / Math.max(16, Math.min(cols, rows) * 0.44),
          );
          const ringStrength = contour * 0.78 + secondaryContour * 0.22 + nearLogo * 0.18;
          const ringGate = hash(x, y, Math.floor(time / 6) + Math.round(contourDistance * 3));

          if (ringStrength > 0.56 && ringGate > 0.16) {
            const ringGlyphSeed =
              Math.floor(time / 8) + Math.round(contourDistance * 4) + Math.round(distance);
            const switcher = hash(x, y, ringGlyphSeed);
            backgroundRow += switcher > 0.5 ? "1" : "0";
          } else {
            backgroundRow += " ";
          }
        }

        backgroundRows.push(backgroundRow);
      }

      backgroundField.textContent = backgroundRows.join("\n");
      time += pulseSpeed;
      frameId = requestAnimationFrame(render);
    };

    logo.addEventListener("load", buildLogoMask);
    window.addEventListener("resize", resize);
    resize();
    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      logo.removeEventListener("load", buildLogoMask);
      backgroundField.textContent = "";
    };
  }, [logoPlacement, useAbstractGlyphs]);

  return (
    <div className={styles.heroBinaryFlow} aria-hidden="true">
      <div ref={backgroundRef} className={`${styles.heroBinaryField} ${styles.heroBinaryBackground}`} />
    </div>
  );
}

function HeroFlatGrid02() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const logo = new Image();
    logo.src = "/assets/ryy-signature.svg";

    const maskCanvas = document.createElement("canvas");
    const maskContext = maskCanvas.getContext("2d");
    const influenceCanvas = document.createElement("canvas");
    const influenceContext = influenceCanvas.getContext("2d");
    let maskPixels: Uint8ClampedArray | null = null;
    let influencePixels: Uint8ClampedArray | null = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frameId = 0;
    let time = 0;
    let gridSize = 9;
    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;

    type FlowPoint = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      phase: number;
      seed: number;
      logo: number;
      influence: number;
      tangentX: number;
      tangentY: number;
    };

    let flowPoints: FlowPoint[] = [];

    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

    const sampleAlpha = (pixels: Uint8ClampedArray | null, x: number, y: number) => {
      if (!pixels || x < 0 || y < 0 || x >= width || y >= height) return 0;

      return pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] / 255;
    };

    const hash = (x: number, y: number) => {
      const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;

      return value - Math.floor(value);
    };

    const noise = (x: number, y: number, t: number) => {
      const sin1 = Math.sin(x * 0.01 + t);
      const sin2 = Math.sin(y * 0.01 + t * 0.8);
      const sin3 = Math.sin((x + y) * 0.005 + t * 1.2);

      return (sin1 + sin2 + sin3) / 3;
    };

    const buildMask = () => {
      if (
        !maskContext ||
        !influenceContext ||
        !logo.complete ||
        !logo.naturalWidth ||
        !logo.naturalHeight
      ) {
        maskPixels = null;
        influencePixels = null;
        return;
      }

      maskCanvas.width = width;
      maskCanvas.height = height;
      influenceCanvas.width = width;
      influenceCanvas.height = height;
      maskContext.clearRect(0, 0, width, height);
      influenceContext.clearRect(0, 0, width, height);

      const logoAspect = logo.naturalWidth / logo.naturalHeight;
      const compact = width < 720;
      let logoWidth = Math.min(width * (compact ? 0.88 : 0.62), height * 2.18);
      let logoHeight = logoWidth / logoAspect;
      const maxLogoHeight = height * (compact ? 0.24 : 0.42);

      if (logoHeight > maxLogoHeight) {
        logoHeight = maxLogoHeight;
        logoWidth = logoHeight * logoAspect;
      }

      const logoX = (width - logoWidth) / 2;
      const logoY = height * (compact ? 0.55 : 0.54) - logoHeight / 2;

      maskContext.drawImage(logo, logoX, logoY, logoWidth, logoHeight);
      maskPixels = maskContext.getImageData(0, 0, width, height).data;

      influenceContext.save();
      influenceContext.filter = `blur(${compact ? 10 : 16}px)`;
      influenceContext.globalAlpha = 0.86;
      influenceContext.drawImage(logo, logoX, logoY, logoWidth, logoHeight);
      influenceContext.restore();
      influenceContext.drawImage(logo, logoX, logoY, logoWidth, logoHeight);
      influencePixels = influenceContext.getImageData(0, 0, width, height).data;
    };

    const buildGrid = () => {
      flowPoints = [];
      gridSize = width < 560 ? 8 : width < 1180 ? 9 : 10;
      const gradientRadius = gridSize * 1.5;

      for (let y = gridSize / 2; y < height; y += gridSize) {
        for (let x = gridSize / 2; x < width; x += gridSize) {
          const logoSignal = sampleAlpha(maskPixels, x, y);
          const influence = sampleAlpha(influencePixels, x, y);
          const gradientX =
            sampleAlpha(influencePixels, x + gradientRadius, y) -
            sampleAlpha(influencePixels, x - gradientRadius, y);
          const gradientY =
            sampleAlpha(influencePixels, x, y + gradientRadius) -
            sampleAlpha(influencePixels, x, y - gradientRadius);
          const gradientLength = Math.hypot(gradientX, gradientY);

          flowPoints.push({
            x,
            y,
            vx: 0,
            vy: 0,
            phase: hash(x, y) * Math.PI * 2,
            seed: hash(x + 37, y + 71),
            logo: logoSignal,
            influence,
            tangentX: gradientLength > 0.002 ? -gradientY / gradientLength : 0,
            tangentY: gradientLength > 0.002 ? gradientX / gradientLength : 0,
          });
        }
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildMask();
      buildGrid();
      context.fillStyle = "#f0eee6";
      context.fillRect(0, 0, width, height);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
      pointerActive = pointerX >= 0 && pointerX <= rect.width && pointerY >= 0 && pointerY <= rect.height;
    };

    const animate = () => {
      context.fillStyle = "rgba(240, 238, 230, 0.17)";
      context.fillRect(0, 0, width, height);
      context.lineCap = "round";
      time += 0.005;

      flowPoints.forEach((point) => {
        const noiseValue = noise(point.x, point.y, time + point.phase * 0.06);
        const secondaryNoise = noise(point.y + 140, point.x - 90, time * 0.72 + point.seed * 3);
        const flowAngle = noiseValue * Math.PI * 4 + secondaryNoise * 0.38;
        let directionX = Math.cos(flowAngle);
        let directionY = Math.sin(flowAngle);

        if (point.influence > 0.015 && (point.tangentX !== 0 || point.tangentY !== 0)) {
          let tangentX = point.tangentX;
          let tangentY = point.tangentY;

          if (directionX * tangentX + directionY * tangentY < 0) {
            tangentX *= -1;
            tangentY *= -1;
          }

          const logoBlend = clamp(point.influence * 0.72 + point.logo * 0.28, 0, 0.92);
          directionX = directionX * (1 - logoBlend) + tangentX * logoBlend;
          directionY = directionY * (1 - logoBlend) + tangentY * logoBlend;
          const directionLength = Math.hypot(directionX, directionY) || 1;
          directionX /= directionLength;
          directionY /= directionLength;
        }

        const pulse = 0.5 + 0.5 * Math.sin(time * 2.2 + point.phase);
        const baseLength = 0.7 + pulse * 2.4;
        const logoLength = point.logo * (width < 720 ? 9 : 14) + point.influence * 4.5;
        let targetX = directionX * (baseLength + logoLength);
        let targetY = directionY * (baseLength + logoLength);

        if (pointerActive) {
          const dx = pointerX - point.x;
          const dy = pointerY - point.y;
          const distance = Math.hypot(dx, dy);
          const pointerRadius = width < 720 ? 92 : 150;

          if (distance > 0 && distance < pointerRadius) {
            const pointerStrength = (1 - distance / pointerRadius) * 2.2;
            targetX += (dx / distance) * pointerStrength;
            targetY += (dy / distance) * pointerStrength;
          }
        }

        const responsiveness = 0.045 + point.influence * 0.045;
        point.vx += (targetX - point.vx) * responsiveness;
        point.vy += (targetY - point.vy) * responsiveness;

        const speed = Math.hypot(point.vx, point.vy);
        const lineAlpha = clamp(0.07 + speed * 0.025 + point.influence * 0.24 + point.logo * 0.22, 0.06, 0.68);
        const dotAlpha = clamp(0.11 + speed * 0.012 + point.influence * 0.12 + point.logo * 0.18, 0.08, 0.48);
        const dotSize = 0.8 + point.logo * 0.55;

        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(point.x + point.vx, point.y + point.vy);
        context.strokeStyle = `rgba(35, 35, 32, ${lineAlpha})`;
        context.lineWidth = 0.58 + point.influence * 0.34 + point.logo * 0.5;
        context.stroke();

        context.fillStyle = `rgba(35, 35, 32, ${dotAlpha})`;
        context.fillRect(point.x - dotSize / 2, point.y - dotSize / 2, dotSize, dotSize);
      });

      frameId = requestAnimationFrame(animate);
    };

    logo.addEventListener("load", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", resize);
    resize();
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", resize);
      logo.removeEventListener("load", resize);
      context.clearRect(0, 0, width, height);
      flowPoints = [];
    };
  }, []);

  return (
    <div className={styles.heroUnityFlow} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.heroUnityCanvas} />
    </div>
  );
}

function HeroPerspectiveLines03() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const logo = new Image();
    logo.src = "/assets/ryy-signature.svg";

    const maskCanvas = document.createElement("canvas");
    const maskContext = maskCanvas.getContext("2d");
    const influenceCanvas = document.createElement("canvas");
    const influenceContext = influenceCanvas.getContext("2d");
    let maskPixels: Uint8ClampedArray | null = null;
    let influencePixels: Uint8ClampedArray | null = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frameId = 0;
    let time = 0;
    let logoBounds = { x: 0, y: 0, width: 0, height: 0 };

    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
    const smoothstep = (value: number) => value * value * (3 - 2 * value);

    const sampleAlpha = (pixels: Uint8ClampedArray | null, x: number, y: number) => {
      if (!pixels || x < 0 || y < 0 || x >= width || y >= height) return 0;

      return pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] / 255;
    };

    const noise = (x: number, y: number, t: number) => {
      const sin1 = Math.sin(x * 0.006 + t);
      const sin2 = Math.sin(y * 0.009 + t * 0.82);
      const sin3 = Math.sin((x + y) * 0.004 + t * 1.18);

      return (sin1 + sin2 + sin3) / 3;
    };

    const buildMask = () => {
      if (
        !maskContext ||
        !influenceContext ||
        !logo.complete ||
        !logo.naturalWidth ||
        !logo.naturalHeight
      ) {
        maskPixels = null;
        influencePixels = null;
        return;
      }

      maskCanvas.width = width;
      maskCanvas.height = height;
      influenceCanvas.width = width;
      influenceCanvas.height = height;
      maskContext.clearRect(0, 0, width, height);
      influenceContext.clearRect(0, 0, width, height);

      const logoAspect = logo.naturalWidth / logo.naturalHeight;
      const compact = width < 720;
      let logoWidth = Math.min(width * (compact ? 0.88 : 0.68), height * 2.05);
      let logoHeight = logoWidth / logoAspect;
      const maxLogoHeight = height * (compact ? 0.28 : 0.38);

      if (logoHeight > maxLogoHeight) {
        logoHeight = maxLogoHeight;
        logoWidth = logoHeight * logoAspect;
      }

      logoBounds = {
        x: (width - logoWidth) / 2,
        y: height * (compact ? 0.45 : 0.43) - logoHeight / 2,
        width: logoWidth,
        height: logoHeight,
      };

      maskContext.drawImage(logo, logoBounds.x, logoBounds.y, logoBounds.width, logoBounds.height);
      maskPixels = maskContext.getImageData(0, 0, width, height).data;

      influenceContext.save();
      influenceContext.filter = `blur(${compact ? 30 : 52}px)`;
      influenceContext.drawImage(logo, logoBounds.x, logoBounds.y, logoBounds.width, logoBounds.height);
      influenceContext.drawImage(logo, logoBounds.x, logoBounds.y, logoBounds.width, logoBounds.height);
      influenceContext.restore();
      influencePixels = influenceContext.getImageData(0, 0, width, height).data;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildMask();
      context.fillStyle = "#f0eee6";
      context.fillRect(0, 0, width, height);
    };

    const getLinePoint = (baseX: number, baseY: number, rowIndex: number) => {
      const alpha = sampleAlpha(maskPixels, baseX, baseY);
      const softAlpha = sampleAlpha(influencePixels, baseX, baseY);
      const field = noise(baseX, baseY, time + rowIndex * 0.04);
      const logoCenterY = logoBounds.y + logoBounds.height / 2;
      const verticalRadius = Math.max(1, logoBounds.height * (width < 720 ? 2.05 : 1.9));
      const verticalEcho = smoothstep(
        clamp(1 - Math.abs(baseY - logoCenterY) / verticalRadius, 0, 1),
      );
      const horizontalPadding = Math.max(1, logoBounds.width * 0.34);
      const horizontalDistance =
        baseX < logoBounds.x
          ? logoBounds.x - baseX
          : baseX > logoBounds.x + logoBounds.width
            ? baseX - (logoBounds.x + logoBounds.width)
            : 0;
      const horizontalEcho = smoothstep(clamp(1 - horizontalDistance / horizontalPadding, 0, 1));
      const neighboringEcho = smoothstep(verticalEcho * horizontalEcho);
      const wave =
        Math.sin(baseX * 0.007 - time * 1.7 + rowIndex * 0.085) * 0.62 +
        Math.sin(baseX * 0.014 + time * 1.18 - rowIndex * 0.052) * 0.28 +
        Math.sin(baseX * 0.0035 - time * 0.72 + rowIndex * 0.035) * 0.1;
      const shapeSignal = smoothstep(clamp(softAlpha * 0.94 + alpha * 0.22, 0, 1));
      const echoAmplitude =
        neighboringEcho * (width < 720 ? 6 : 10.5) + softAlpha * (width < 720 ? 17 : 28);
      const shapeLift = -shapeSignal * (width < 720 ? 23 : 40);
      const flow = field * (width < 720 ? 5.8 : 7.2);
      const y = baseY + flow + wave * echoAmplitude + shapeLift;

      return {
        x: baseX,
        y,
        movement: Math.max(shapeSignal, neighboringEcho * 0.42),
        rise: clamp((baseY - y) / (width < 720 ? 38 : 58), 0, 1),
      };
    };

    const drawFlatLine = (rowIndex: number, baseY: number) => {
      const step = width < 720 ? 7 : 8;
      const points: Array<ReturnType<typeof getLinePoint>> = [];

      for (let baseX = -width * 0.08; baseX <= width * 1.08; baseX += step) {
        points.push(getLinePoint(baseX, baseY, rowIndex));
      }

      if (points.length < 2) return;

      const maxMovement = points.reduce((maximum, point) => Math.max(maximum, point.movement), 0);
      const first = points[0];
      const last = points[points.length - 1];

      context.beginPath();
      context.moveTo(first.x, first.y);

      for (let index = 1; index < points.length - 1; index++) {
        const point = points[index];
        const next = points[index + 1];
        const midpointX = (point.x + next.x) / 2;
        const midpointY = (point.y + next.y) / 2;

        context.quadraticCurveTo(point.x, point.y, midpointX, midpointY);
      }

      context.lineTo(last.x, last.y);
      const baseAlpha = Math.min(0.62, 0.15 + maxMovement * 0.14);
      const baseWidth = 0.82;
      context.strokeStyle = `rgba(8, 8, 7, ${baseAlpha})`;
      context.lineWidth = baseWidth;
      context.lineCap = "round";
      context.lineJoin = "round";
      context.stroke();

      for (let index = 1; index < points.length - 1; index += 2) {
        const previous = points[index - 1];
        const point = points[index];
        const next = points[index + 1];
        const rise = (previous.rise + point.rise * 2 + next.rise) / 4;

        if (rise < 0.025) continue;

        const startX = (previous.x + point.x) / 2;
        const startY = (previous.y + point.y) / 2;
        const endX = (point.x + next.x) / 2;
        const endY = (point.y + next.y) / 2;

        context.beginPath();
        context.moveTo(startX, startY);
        context.quadraticCurveTo(point.x, point.y, endX, endY);
        context.strokeStyle = `rgba(8, 8, 7, ${Math.min(0.64, baseAlpha + rise * 0.08)})`;
        context.lineWidth = baseWidth + smoothstep(rise) * 0.92;
        context.stroke();
      }
    };

    const animate = () => {
      context.fillStyle = "#f0eee6";
      context.fillRect(0, 0, width, height);
      time += 0.0062;

      const lineSpacing = width < 720 ? 6.5 : 7;
      const startY = -lineSpacing * 2;
      const rows = Math.ceil((height + lineSpacing * 4) / lineSpacing) + 1;

      for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
        const baseY = startY + rowIndex * lineSpacing;

        drawFlatLine(rowIndex, baseY);
      }

      context.globalAlpha = 1;

      frameId = requestAnimationFrame(animate);
    };

    logo.addEventListener("load", resize);
    window.addEventListener("resize", resize);
    resize();
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      logo.removeEventListener("load", resize);
      context.clearRect(0, 0, width, height);
    };
  }, []);

  return (
    <div className={styles.heroUnityFlow} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.heroUnityCanvas} />
    </div>
  );
}

function HeroBackground({ variant }: { variant: HeroBackgroundVariant }) {
  if (variant === "01") {
    return <HeroBinaryFlow01B useAbstractGlyphs logoPlacement="center" />;
  }

  if (variant === "01-b") {
    return <HeroBinaryFlow01B />;
  }

  if (variant === "01-c") {
    return <HeroBinaryFlow01B useAbstractGlyphs logoPlacement="lower" />;
  }

  if (variant === "02") {
    return <HeroFlatGrid02 />;
  }

  return <HeroPerspectiveLines03 />;
}

export default function MonologVersion() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navOnLight, setNavOnLight] = useState(false);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-monolog-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = aboutOpen || menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [aboutOpen, menuOpen]);

  useEffect(() => {
    const updateNavTone = () => {
      const probeY = Math.min(96, window.innerHeight - 1);
      const probeX = Math.round(window.innerWidth / 2);
      const section = document
        .elementsFromPoint(probeX, probeY)
        .find(
          (element): element is HTMLElement =>
            element instanceof HTMLElement && element.dataset.navTone !== undefined,
        );
      const nextNavOnLight = section?.dataset.navTone === "light";

      setNavOnLight((current) => (current === nextNavOnLight ? current : nextNavOnLight));
    };

    updateNavTone();
    window.addEventListener("scroll", updateNavTone, { passive: true });
    window.addEventListener("resize", updateNavTone);

    return () => {
      window.removeEventListener("scroll", updateNavTone);
      window.removeEventListener("resize", updateNavTone);
    };
  }, []);

  const closeOverlays = () => {
    setAboutOpen(false);
    setMenuOpen(false);
  };

  const openAbout = () => {
    setAboutOpen(true);
    setMenuOpen(false);
  };

  return (
    <main className={styles.siteShell} id="top">
      <header
        className={`${styles.navbar} ${navOnLight ? styles.navOnLight : ""}`}
        aria-label="Portfolio navigation"
      >
        <a className={styles.brandLockup} href="#top" onClick={closeOverlays}>
          <img src="/assets/ryy-signature.svg" alt="Raúl Yslas" />
        </a>

        <nav className={styles.navLinks} aria-label="Primary">
          <button type="button" onClick={openAbout}>
            About
          </button>
          <a href="#work" onClick={closeOverlays}>
            Work
          </a>
          <a href="#services" onClick={closeOverlays}>
            Services
          </a>
          <a href="#process" onClick={closeOverlays}>
            Methodology
          </a>
        </nav>

        <div className={styles.navActions}>
          <button
            type="button"
            className={styles.soundButton}
            aria-label="Sound disabled"
          >
            ×
          </button>
          <a href="mailto:hola@raulyslas.com">Let&apos;s talk ↗</a>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <span aria-hidden="true">{menuOpen ? "x" : "+"}</span>
          </button>
        </div>
      </header>

      <div
        className={`${styles.menuOverlay} ${menuOpen ? styles.isOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className={styles.menuShade}
          aria-label="Close menu"
          onClick={closeOverlays}
        />
        <div className={styles.menuPanel}>
          <div className={styles.menuEyebrow}>
            <span>Navigation</span>
            <span>Portfolio V1 / Monolog study</span>
          </div>
          <div className={styles.menuBody}>
            <div className={styles.menuList}>
              {menuItems.map((item) =>
                item.modal ? (
                  <button type="button" key={item.label} onClick={openAbout}>
                    <span>{item.number}</span>
                    <strong>{item.label}</strong>
                    <span aria-hidden="true">+</span>
                  </button>
                ) : (
                  <a key={item.label} href={item.href} onClick={closeOverlays}>
                    <span>{item.number}</span>
                    <strong>{item.label}</strong>
                    <span aria-hidden="true">→</span>
                  </a>
                ),
              )}
            </div>

            <aside className={styles.menuPreview} aria-label="Current focus">
              <div className={styles.previewImage}>
                <img src="/assets/ignicion-cover.jpg" alt="" />
              </div>
              <p>Current focus</p>
              <h2>UX leadership for complex product and AI work, from direction to delivery.</h2>
              <a href="#work">See selected work</a>
            </aside>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.aboutBackdrop} ${aboutOpen ? styles.isOpen : ""}`}
        aria-label="Close about panel"
        onClick={() => setAboutOpen(false)}
      />
      <aside
        className={`${styles.aboutPanel} ${aboutOpen ? styles.isOpen : ""}`}
        aria-hidden={!aboutOpen}
        aria-label="About Raúl Yslas"
      >
        <div className={styles.aboutHead}>
          <span>About Raúl</span>
          <button type="button" onClick={() => setAboutOpen(false)}>
            Close
          </button>
        </div>
        <div className={styles.aboutBody}>
          <p className={styles.aboutIntro}>
            I am Raúl Yslas, a product and creative design leader who helps
            teams turn complex business, product, and AI challenges into
            clearer strategies and more useful experiences.
          </p>

          <div className={styles.aboutCover} aria-hidden="true">
            <img src="/assets/acnur-cover.jpg" alt="" />
            <span>listen</span>
            <span>frame</span>
            <span>obsess</span>
            <span>build</span>
          </div>

          <p className={styles.aboutCopy}>
            My path runs from music production, global agency work, and
            co-founding a design and innovation consultancy to product strategy,
            healthcare, enterprise UX, GenAI, teaching, and hands-on digital
            delivery. That breadth taught me to use research, strategy, and
            creativity as connected tools: understand people, frame the right
            problem, align the room, and move ideas into products teams can
            test and ship.
          </p>

          <div className={styles.signalStrip} aria-label="Experience signals">
            {signals.map((signal) => (
              <span key={signal}>{signal}</span>
            ))}
          </div>

          <div className={styles.principleGrid}>
            {principles.map((principle) => (
              <article key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </aside>

      <section className={styles.heroHome} data-nav-tone="light">
        <HeroBackground variant={HERO_BACKGROUND_VARIANT} />
        <div className={styles.texture} aria-hidden="true" />

        <div className={styles.heroClaim} data-monolog-reveal>
          <div className={styles.claimGlyph} aria-hidden="true" />
          <h1>
            I turn complex product and AI challenges into clear, trusted
            experiences teams can ship.
          </h1>
          <p>
            Product design leadership grounded in research, strategy, and
            creativity—made real through hands-on execution. Open to selected
            freelance missions and senior product design roles.
          </p>
        </div>

        <div className={styles.heroStats}>
          {heroStats.map((stat) => (
            <article key={stat.value} data-monolog-reveal>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.approachHome} id="approach" data-nav-tone="dark">
        <div className={styles.approachLogoGhost} aria-hidden="true">
          <img src="/assets/ryy-signature.svg" alt="" />
        </div>
        <div className={styles.approachRail} data-monolog-reveal>
          <div className={styles.approachControl}>
            <span>←</span>
            <span>→</span>
            <span>02 / 02</span>
          </div>
          <div>
            <strong>20+</strong>
            <p>Years connecting UX, creative leadership, strategy, and delivery.</p>
          </div>
        </div>
        <div className={styles.approachStatement} data-monolog-reveal>
          <p>
            My career began in music, art direction, advertising, and branding.
            I later co-founded Impactadora, a design and innovation consultancy
            where research, design thinking, creativity, and business
            development became one connected practice. That foundation now
            shapes how I lead product strategy, enterprise UX, and AI work.
          </p>
          <p>
            Inside an organization, I lead design across teams, disciplines,
            and senior stakeholders. As an independent partner, I can carry a
            complex project from framing and research through interaction
            design, prototyping, and delivery.
          </p>
          <p className={styles.approachSupporting}>
            Ambitious teams deserve product experiences as powerful as what
            they are building. When the intelligence, technology, and vision
            are present but the experience does not make them clear, I help
            close that gap.
          </p>
          <div className={styles.approachSignature}>
            <img src="/assets/ryy-signature.svg" alt="" />
            <span>
              Raúl Yslas
              <br />
              Product &amp; Creative Design Lead
            </span>
          </div>
        </div>
      </section>

      <section
        className={styles.brandsHome}
        aria-label="Brands I have worked with"
        data-nav-tone="dark"
      >
        <div className={styles.brandsLabel} data-monolog-reveal>
          <span aria-hidden="true" />
          <p>Brands I’ve worked with</p>
        </div>

        <div className={styles.brandGrid}>
          {brandMarks.map((brand) => (
            <article
              className={styles.brandMarkCard}
              key={brand.name}
              data-monolog-reveal
            >
              <img src={brand.src} alt={`${brand.name} logo`} loading="lazy" />
              <span>{brand.name}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.worksHome} id="work" data-nav-tone="light">
        <div className={styles.caseList}>
          {workStories.map((story, index) => (
            <article className={styles.caseStory} key={story.name} data-monolog-reveal>
              <div
                className={`${styles.caseLabel} ${
                  index === 0 ? "" : styles.caseLabelEmpty
                }`}
                aria-hidden={index !== 0}
              >
                <span aria-hidden="true" />
                <p>Latest cases</p>
              </div>

              <div className={styles.caseMedia}>
                <img src={story.image} alt={`${story.name} project visual`} />
              </div>

              <div className={styles.caseContent}>
                <div className={styles.caseKicker}>
                  <span>SS</span>
                  <span>{story.number}</span>
                </div>

                <h2>{story.name}</h2>
                <p className={styles.caseLead}>{story.title}</p>
                <p className={styles.caseBody}>{story.body}</p>

                <div className={styles.caseProof}>
                  <strong>{story.proof}</strong>
                  <p>{story.proofText}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.experienceHome}
        aria-label="Previous experiences"
        data-nav-tone="dark"
      >
        <div className={styles.experienceRail} data-monolog-reveal>
          <div className={styles.experienceControl}>
            <span>←</span>
            <span>→</span>
            <span>03 / 03</span>
          </div>
          <p>(Teams, studios, classrooms, and product rooms)</p>
        </div>

        <div className={styles.experienceMain} data-monolog-reveal>
          <div className={styles.experienceLabel}>
            <span aria-hidden="true" />
            <p>Previous experiences</p>
          </div>

          <div className={styles.experienceStack}>
            {experienceRows.map((experience, index) => (
              <article
                className={index === 0 ? styles.experienceActive : ""}
                key={experience.name}
              >
                <h2>{experience.name}</h2>
                <p>{experience.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className={styles.experienceCard} data-monolog-reveal>
          <img src="/assets/acnur-cover.jpg" alt="" />
          <p>
            A product design leader shaped by enterprise products, consulting,
            agencies, classrooms, independent ventures, and creative work
            performed across more than 20 countries.
          </p>
        </aside>

        <div className={styles.experienceWord} aria-hidden="true">
          PREVIOUS
        </div>
      </section>

      <section className={styles.problemHome} id="about" data-nav-tone="dark">
        <div className={styles.problemLead} data-monolog-reveal>
          <p>05 / Where I add value</p>
          <h2>Complex work needs a leader who can connect the room and still make the work.</h2>
        </div>
        <div className={styles.problemRows}>
          {problemRows.map((row) => (
            <article key={row.label} data-monolog-reveal>
              <span>{row.label}</span>
              <p>{row.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.gapHome}
        aria-label="Positioning statement"
        data-nav-tone="dark"
      >
        <div className={styles.gapSticky}>
          <div className={styles.gapGrid} aria-hidden="true" />
          <div className={`${styles.gapMedia} ${styles.gapMediaOne}`} aria-hidden="true">
            <img src="/assets/elya-cover.jpg" alt="" />
          </div>
          <div className={`${styles.gapMedia} ${styles.gapMediaTwo}`} aria-hidden="true">
            <img src="/assets/grulani-cover.jpeg" alt="" />
          </div>
          <div className={`${styles.gapMedia} ${styles.gapMediaThree}`} aria-hidden="true">
            <img src="/assets/acnur-cover.jpg" alt="" />
          </div>
          <div className={styles.gapCenter} data-monolog-reveal>
            <h2>
              <span>I lead</span>
              <span>and I make</span>
            </h2>
            <p>
              I can operate at the level of vision, stakeholders, teams, and
              systems, then move into flows, interfaces, prototypes, and
              working proof. That continuity is how complex work reaches
              delivery without losing its intent.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.servicesHome} id="services" data-nav-tone="dark">
        <div className={styles.sectionHeader} data-monolog-reveal>
          <p>06 / Services</p>
          <h2>What I can lead, shape, and deliver.</h2>
        </div>

        <div className={styles.serviceRows}>
          {services.map((service) => (
            <article key={service.title} data-monolog-reveal>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.processHome} id="process" data-nav-tone="light">
        <div className={styles.sectionHeader} data-monolog-reveal>
          <p>07 / Methodology</p>
          <h2>Design thinking grounded in organizational reality.</h2>
        </div>

        <div className={styles.methodologyLead} data-monolog-reveal>
          <span>Adapt and deliver</span>
          <p>{methodologyStatement}</p>
        </div>

        <div className={styles.processSteps}>
          {process.map((step) => (
            <article key={step.title} data-monolog-reveal>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.faqHome}
        aria-label="Frequently asked questions"
        data-nav-tone="light"
      >
        <div className={styles.faqHeader} data-monolog-reveal>
          <p>08 / FAQ</p>
          <h2>Useful before we talk.</h2>
        </div>
        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0} data-monolog-reveal>
              <summary>
                <span>{faq.question}</span>
                <span aria-hidden="true">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.ctaHome} data-nav-tone="dark">
        <div className={styles.ctaImage} aria-hidden="true">
          <img src="/assets/ignicion-cover.jpg" alt="" />
        </div>
        <div className={styles.ctaInner} data-monolog-reveal>
          <p>09 / Selected freelance missions + senior product roles</p>
          <h2>
            <span>Let&apos;s turn</span>
            <span>complex work</span>
            <span>into</span>
            <span>delivery</span>
          </h2>
          <a href="mailto:hola@raulyslas.com">hola@raulyslas.com</a>
        </div>
      </section>

      <footer className={styles.footer}>
        <div>
          <strong>Raúl Yslas</strong>
          <span>Product &amp; Creative Design Lead</span>
        </div>
        <nav aria-label="Version links">
          <a href="https://www.linkedin.com/in/raulyslas">LinkedIn</a>
          <a href="/">Current homepage</a>
          <a href="/monolog-v1">Previous Monolog version</a>
        </nav>
      </footer>
    </main>
  );
}
