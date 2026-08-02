"use client";

import type { CSSProperties } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./monolog.module.css";

const menuItems = [
  { number: "01", label: "About", href: "#about", modal: true },
  { number: "02", label: "Approach", href: "#approach" },
  { number: "03", label: "Work", href: "#work" },
  { number: "04", label: "Experience", href: "#experience" },
  { number: "05", label: "Short version", href: "#short-version" },
  { number: "06", label: "Contact", href: "mailto:hola@raulyslas.com" },
];

function SectionTitleReveal({
  label,
  tone = "light",
}: {
  label: string;
  tone?: "light" | "dark";
}) {
  const titleRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.25 },
    );

    observer.observe(title);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`${styles.sectionTitleReveal} ${
        tone === "dark" ? styles.sectionTitleDark : styles.sectionTitleLight
      }`}
      aria-label={label}
      ref={titleRef}
    >
      <span className={styles.sectionTitleWords} aria-hidden="true">
        {label.split(" ").map((word, index) => (
          <span className={styles.sectionTitleWord} key={`${word}-${index}`}>
            <TyperWord active={active} delay={80 + index * 120} word={word} />
          </span>
        ))}
      </span>
    </div>
  );
}

const heroStats = [
  {
    value: "Spot what matters",
    label:
      "I notice the gaps, patterns, and opportunities others miss—then focus the team on the problem worth solving.",
  },
  {
    value: "Lead through complexity",
    label:
      "I bring experts, product, engineering, and stakeholders around one clear direction without simplifying away what matters.",
  },
  {
    value: "Make the unfamiliar intuitive",
    label:
      "I find the right analogy for what people need, turning complex technology into an experience that feels natural to understand and use.",
  },
  {
    value: "Augment the expert",
    label:
      "I shape AI to extend what people can do without taking judgment or control out of their hands.",
  },
  {
    value: "Deliver the outcome",
    label:
      "I adapt to the team, constraints, and stage of the work to turn direction into something real, testable, and valuable.",
  },
];

const workStories = [
  {
    number: "01/03",
    name: "Sanofi",
    type: "Global UX / GenAI / Healthcare",
    title: "AI that works with healthcare expertise—not around it.",
    body: "Leading experience design for enterprise healthcare products, where the system can support the work but people remain responsible for what happens next.",
    proof: "Role",
    proofText: "Global UX and GenAI design leadership across product direction, interaction, and team alignment.",
    image: "/assets/elya-cover.jpg",
  },
  {
    number: "02/03",
    name: "Iterel",
    type: "Intelligent product / Venture build",
    title: "Close the gap between thinking and making.",
    body: "A product system that turns strategy into working proof early, so teams can test decisions in context instead of debating abstractions.",
    proof: "Move",
    proofText: "Product direction, experience model, and prototype shaped as one continuous piece of work.",
    image: "/assets/ignicion-cover.jpg",
  },
  {
    number: "03/03",
    name: "Cogniself",
    type: "Intelligent product / Self-knowledge",
    title: "Insight without the oracle.",
    body: "A guided assessment experience that uses AI to help people interpret patterns—not hand them a verdict about who they are.",
    proof: "Principle",
    proofText: "The system offers perspective. The person keeps the meaning.",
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

const careerTimeline = [
  {
    from: 2022,
    to: 2026,
    timelineYear: 2026,
    name: "Sanofi",
    role: "Global CX / UX Design Lead · GenAI / R&D",
    description:
      "Leading experience design across complex healthcare systems—from global UX, research, and distributed delivery to current GenAI transformation across R&D.",
    skills: ["Design leadership", "Product strategy", "User research", "AI integration"],
    track: "product",
    sourceTracks: ["product", "ai"],
    color: "#9b7cff",
  },
  {
    from: 2006,
    to: 2026,
    name: "Independent practice",
    role: "Product and UX design consultant",
    description:
      "An independent practice running in parallel with larger roles: helping founders, startups, and organisations move from difficult questions to useful products and working proof.",
    skills: ["Product discovery", "UX strategy", "Prototyping", "Venture building"],
    pauses: [{ from: 2013, to: 2016 }],
    dateLabel: "2006—2012 / 2017—Present · Parallel practice",
    parallel: true,
    track: "independent",
  },
  {
    from: 2018,
    to: 2020,
    name: "Miami Ad School",
    role: "Professor",
    description:
      "Taught creativity as a structured, research-informed practice—making the process of forming, testing, and refining ideas understandable and applicable.",
    skills: ["Teaching", "Creative methods", "Critique", "Problem solving"],
    track: "teaching",
    color: "#ff2bd6",
  },
  {
    from: 2013,
    to: 2016,
    name: "Impactadora",
    role: "Co-founder & Creative Director",
    description:
      "Built a boutique design and innovation consultancy helping organisations connect human needs, business reality, and creative thinking to shape clearer strategies and stronger products.",
    skills: ["Design thinking", "User research", "Strategic design", "Business development"],
    track: "product",
  },
  {
    from: 2013,
    to: 2014,
    name: "Flock Isobar",
    role: "Creative Art Director",
    description:
      "Turned strategic challenges into communication concepts, innovation proposals, and campaign executions for brands including Nike, Coca-Cola, Burger King, and Domino’s.",
    skills: ["Creative direction", "Art direction", "Communication", "Campaigns"],
    track: "advertising",
  },
  {
    from: 2012,
    to: 2012,
    name: "McCann",
    role: "Art Director",
    description:
      "Developed integrated campaigns for global brands including Chevrolet and Coca-Cola across television, print, and outdoor media.",
    skills: ["Art direction", "Advertising", "Brand systems", "Visual communication"],
    track: "advertising",
  },
  {
    from: 2000,
    to: 2012,
    name: "Music",
    role: "Producer & live performer",
    description:
      "Produced electronic music for independent labels and performed in more than 20 countries—an early education in audience, cross-cultural communication, creative production, and finishing the work.",
    skills: ["Music production", "Live performance", "Audience experience", "Creative discipline"],
    track: "music",
  },
];

const careerTracks = [
  {
    id: "music",
    label: "Music",
    from: 2000,
    to: 2012,
    color: "#4f8dff",
    position: "4%",
    offset: "21px",
    mobileOffset: "9px",
    labelShift: "18px",
  },
  {
    id: "photography",
    label: "Photography",
    from: 2009,
    to: 2026,
    color: "#45d7e8",
    position: "16%",
    offset: "34px",
    mobileOffset: "15px",
    labelShift: "18px",
  },
  {
    id: "independent",
    label: "Independent",
    from: 2006,
    to: 2026,
    pauses: [{ from: 2013, to: 2016 }],
    color: "#ed682c",
    position: "39%",
    offset: "48px",
    mobileOffset: "21px",
    labelShift: "120px",
  },
  {
    id: "advertising",
    label: "Branding + advertising",
    from: 2006,
    to: 2022,
    color: "#f0bd59",
    position: "27%",
    offset: "128px",
    mobileOffset: "57px",
    labelShift: "18px",
  },
  {
    id: "teaching",
    label: "Teaching",
    from: 2018,
    to: 2020,
    color: "#b18cff",
    position: "64%",
    offset: "102px",
    mobileOffset: "45px",
    labelShift: "18px",
  },
  {
    id: "product",
    label: "Product + design",
    from: 2013,
    to: 2026,
    color: "#67c7b0",
    position: "79%",
    offset: "74px",
    mobileOffset: "33px",
    labelShift: "18px",
  },
  {
    id: "ai",
    label: "Artificial intelligence",
    from: 2022,
    to: 2026,
    color: "#d8ff45",
    position: "96%",
    offset: "144px",
    mobileOffset: "63px",
    labelShift: "18px",
  },
  {
    id: "leadership",
    label: "Leadership + collaboration",
    from: 2012,
    to: 2026,
    color: "#ff8a66",
    position: "88%",
    offset: "116px",
    mobileOffset: "51px",
    labelShift: "18px",
  },
];

const careerLaneNarratives = [
  {
    track: "music",
    label: "Music",
    description:
      "Producing and performing internationally taught me to shape attention over time, respond to audiences, collaborate under pressure, and finish the work.",
    skills: ["Composition", "Live performance", "Audience awareness"],
  },
  {
    track: "photography",
    label: "Photography",
    description:
      "A permanent creative practice that sharpens observation, framing, timing, and the ability to notice what others overlook.",
    skills: ["Observation", "Visual judgement", "Storytelling"],
  },
  {
    track: "independent",
    label: "Independent practice",
    description:
      "Helping founders and organisations turn difficult questions into useful products and working proof—staying close to strategy, making, and delivery.",
    skills: ["Product discovery", "UX strategy", "Venture building"],
  },
  {
    track: "advertising",
    label: "Branding + advertising",
    description:
      "Translating strategy into memorable ideas and coherent brand experiences through narrative, identity, cultural awareness, and disciplined creative direction.",
    skills: ["Creative direction", "Brand systems", "Campaigns"],
  },
  {
    track: "teaching",
    label: "Teaching",
    description:
      "Making creative thinking explicit through clear methods, useful critique, psychological safety, and learning through practice.",
    skills: ["Creative methods", "Critique", "Mentoring"],
  },
  {
    track: "product",
    label: "Product + design",
    description:
      "Creating purposeful systems that balance function and beauty, grounded in user insight and aligned with business and technical realities.",
    skills: ["Design thinking", "User insight", "Experience systems"],
  },
  {
    track: "ai",
    timelineYear: 2026,
    label: "Artificial intelligence",
    description:
      "Building AI products that augment human capability, with context awareness as the foundation of useful, responsible experiences.",
    skills: ["AI product strategy", "Augmentation", "Context-aware design"],
  },
  {
    track: "leadership",
    label: "Leadership + collaboration",
    description:
      "Directing multidisciplinary talent and building the teams, workflows, and conditions that help complex creative work succeed and scale.",
    skills: ["Talent direction", "Team building", "Design operations"],
  },
];

const careerTrackById = Object.fromEntries(
  careerTracks.map((track) => [track.id, track]),
);

const isRangePausedAtYear = (
  item: {
    from: number;
    to: number;
    pauses?: readonly { from: number; to: number }[];
  },
  year: number,
) =>
  item.pauses?.some((pause) => year >= pause.from && year <= pause.to) ??
  false;

const isRangeActiveAtYear = (
  item: {
    from: number;
    to: number;
    pauses?: readonly { from: number; to: number }[];
  },
  year: number,
) =>
  year >= item.from &&
  year <= item.to &&
  !isRangePausedAtYear(item, year);

type CareerWheelRun = {
  endIndex: number;
  startIndex: number;
};

const getCareerWheelRuns = (item: {
  from: number;
  to: number;
  pauses?: readonly { from: number; to: number }[];
}) => {
  const runs: CareerWheelRun[] = [];
  let runStart: number | null = null;

  careerWheelYears.forEach((year, index) => {
    const active = isRangeActiveAtYear(item, year);
    if (active && runStart === null) runStart = index;
    if (!active && runStart !== null) {
      runs.push({ startIndex: runStart, endIndex: index - 1 });
      runStart = null;
    }
  });

  if (runStart !== null) {
    runs.push({
      startIndex: runStart,
      endIndex: careerWheelYears.length - 1,
    });
  }

  return runs;
};

const careerTrackSideById: Record<string, "left" | "right"> = {
  music: "left",
  photography: "right",
  independent: "left",
  advertising: "right",
  teaching: "right",
  product: "left",
  ai: "right",
  leadership: "left",
};

const getCareerExperienceColor = (
  experience: (typeof careerTimeline)[number],
) =>
  "color" in experience && typeof experience.color === "string"
    ? experience.color
    : careerTrackById[experience.track].color;

const careerYears = Array.from({ length: 27 }, (_, index) => 2026 - index);
const careerWheelSequence = [
  ...careerYears,
  ...careerYears.slice(1, -1).reverse(),
];
const careerWheelCycles = 5;
const careerWheelYears = Array.from(
  { length: careerWheelSequence.length * careerWheelCycles },
  (_, index) => careerWheelSequence[index % careerWheelSequence.length],
);
const careerWheelRunsByTrack = new Map(
  careerTracks.map((track) => [track.id, getCareerWheelRuns(track)]),
);
const careerWheelRowHeight = 96;
const careerWheelPerspective = 820;
const careerWheelRadius = 460;
// Stop before the perspective silhouette. Past this angle the projected Y
// reverses direction, which would fold a lane back over itself.
const careerWheelSilhouetteAngle = Math.acos(
  careerWheelRadius / (careerWheelPerspective + careerWheelRadius),
);
const careerWheelMaxAngle =
  careerWheelSilhouetteAngle - (2 * Math.PI) / 180;
const careerWheelMaxDistance =
  careerWheelMaxAngle / (careerWheelRowHeight / careerWheelRadius);
const careerWheelFadeStartDepth = 0.58;

const getCareerWheelProjectedOffset = (angle: number) => {
  const z = careerWheelRadius * (Math.cos(angle) - 1);
  const cameraScale = careerWheelPerspective / (careerWheelPerspective - z);
  return careerWheelRadius * Math.sin(angle) * cameraScale;
};

const getCareerWheelVisual = (distanceFromFocus: number) => {
  const rawAngle =
    (distanceFromFocus * careerWheelRowHeight) / careerWheelRadius;
  const angle = Math.max(
    -careerWheelMaxAngle,
    Math.min(careerWheelMaxAngle, rawAngle),
  );
  const depth = Math.min(1, Math.abs(rawAngle) / careerWheelMaxAngle);
  const fadeProgress = Math.max(
    0,
    Math.min(1, (depth - careerWheelFadeStartDepth) / (1 - careerWheelFadeStartDepth)),
  );
  const easedFade = fadeProgress * fadeProgress * (3 - 2 * fadeProgress);
  const z = careerWheelRadius * (Math.cos(angle) - 1);
  const y = careerWheelRadius * Math.sin(angle);

  return {
    angle,
    depth,
    opacity:
      Math.abs(rawAngle) >= careerWheelMaxAngle
        ? 0
        : Math.max(0.04, 1 - easedFade * 0.96),
    perspectiveScale:
      careerWheelPerspective / (careerWheelPerspective - z),
    position: angle / careerWheelMaxAngle,
    // CSS positive Z points toward the viewer; the cylinder recedes into
    // negative Z as rows move away from the focus, so its tangent uses -theta.
    rotation: (-angle * 180) / Math.PI,
    scale: 1,
    y,
    yShift: y - distanceFromFocus * careerWheelRowHeight,
    z,
  };
};

type ProjectedTrackPoint = {
  opacity: number;
  rowIndex?: number;
  scale: number;
  x: number;
  y: number;
};

type ProjectedWheelRowPoint = Omit<ProjectedTrackPoint, "rowIndex"> & {
  rowIndex: number;
};

type ProjectedTrackRibbonGeometry = {
  bodyEnd: number;
  bodyHalfWidth: number;
  bodyStart: number;
  end: number;
  lineHalfWidth: number;
  start: number;
  taperRows: number;
};

const getProjectedRibbonHalfWidth = (
  ribbon: ProjectedTrackRibbonGeometry,
  rowIndex: number,
  cameraScale = 1,
) => {
  if (rowIndex < ribbon.start || rowIndex > ribbon.end) return 0;
  const smoothstep = (value: number) => {
    const clamped = Math.max(0, Math.min(1, value));
    return clamped * clamped * (3 - 2 * clamped);
  };

  const lineHalfWidth =
    ribbon.lineHalfWidth / Math.max(0.001, cameraScale);

  if (rowIndex < ribbon.bodyStart) {
    const progress = smoothstep(
      (rowIndex - (ribbon.bodyStart - ribbon.taperRows)) / ribbon.taperRows,
    );
    return (
      lineHalfWidth +
      (ribbon.bodyHalfWidth - lineHalfWidth) * progress
    );
  }
  if (rowIndex > ribbon.bodyEnd) {
    const progress = smoothstep(
      (ribbon.bodyEnd + ribbon.taperRows - rowIndex) / ribbon.taperRows,
    );
    return (
      lineHalfWidth +
      (ribbon.bodyHalfWidth - lineHalfWidth) * progress
    );
  }
  return ribbon.bodyHalfWidth;
};

const projectedTrackPath = (rawPoints: ProjectedTrackPoint[]) => {
  const points = rawPoints;
  if (points.length === 0) return "";
  if (points.length === 1) {
    return `M ${points[0].x} ${points[0].y - 1} V ${points[0].y + 1}`;
  }

  const commands = [`M ${points[0].x} ${points[0].y}`];
  points.slice(1).forEach((point) => {
    commands.push(`L ${point.x} ${point.y}`);
  });

  return commands.join(" ");
};

function CareerTimelineInstrument({
  projectTracks = false,
}: {
  projectTracks?: boolean;
}) {
  const instrumentRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const scaleViewportRef = useRef<HTMLDivElement>(null);
  const descriptionLaneRef = useRef<HTMLDivElement>(null);
  const cardLaneRef = useRef<HTMLDivElement>(null);
  const connectorRef = useRef<SVGSVGElement>(null);
  const activeYearRef = useRef(2026);
  const [activeYear, setActiveYear] = useState(2026);

  useLayoutEffect(() => {
    let frame = 0;
    let collisionTimer: number | null = null;
    let wheelExactIndex = careerWheelSequence.length * 2;
    let wheelTravelDirection = 1;
    const selectedTrackRunById = new Map<string, CareerWheelRun>();
    let laneMotionUntil = 0;
    let cardLayoutMotionUntil = 0;
    let narrativeLayoutMotionUntil = 0;
    const entryWasVisible = careerTimeline.map(() => false);
    const entryCollisionUntil = careerTimeline.map(() => 0);
    const entryRevealAt = careerTimeline.map(() => 0);
    const laneWasVisible = careerLaneNarratives.map(() => false);
    const laneCollisionUntil = careerLaneNarratives.map(() => 0);
    const laneRevealAt = careerLaneNarratives.map(() => 0);
    const exitOccupancyDuration = 260;
    const layoutShiftDuration = 560;
    const revealDelay = 620;
    const revealMotionDuration = 720;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const connectorPath = (
      nodeX: number,
      nodeY: number,
      cardInnerX: number,
      cardOuterX: number,
      cardBottomY: number,
      trackTop: number,
      trackBottom: number,
      trackPointAtY?: (y: number) => ProjectedTrackPoint | null,
    ) => {
      const direction = cardInnerX >= nodeX ? 1 : -1;
      const verticalDirection = cardBottomY >= nodeY ? 1 : -1;
      const horizontalRoom = Math.abs(cardInnerX - nodeX);
      const verticalRoom = Math.abs(cardBottomY - nodeY);
      const radius = Math.max(2, Math.min(24, horizontalRoom * 0.24, verticalRoom * 0.46));
      const departureRadius = Math.max(
        2,
        Math.min(20, horizontalRoom * 0.18),
      );
      const beforeInnerX = cardInnerX - direction * radius;
      const beforeBottomY = cardBottomY - verticalDirection * radius;
      const afterInnerX = cardInnerX + direction * radius;
      const departureX = nodeX + direction * departureRadius;
      const trackSpan = Math.max(0, trackBottom - trackTop);
      const preferredApproachY = nodeY - verticalDirection * departureRadius;
      const alternateApproachY = nodeY + verticalDirection * departureRadius;
      const approachY =
        preferredApproachY >= trackTop && preferredApproachY <= trackBottom
          ? preferredApproachY
          : Math.max(trackTop, Math.min(trackBottom, alternateApproachY));
      const approachPoint = trackPointAtY?.(approachY);
      const approachX = approachPoint?.x ?? nodeX;
      const resolvedApproachY = approachPoint?.y ?? approachY;
      const departure = trackSpan > 0 && Math.abs(approachY - nodeY) > 0.5
        ? [
            `M ${approachX} ${resolvedApproachY}`,
            `Q ${nodeX} ${nodeY} ${departureX} ${nodeY}`,
          ]
        : [`M ${nodeX} ${nodeY}`, `H ${departureX}`];

      if (verticalRoom <= 4) {
        return [...departure, `H ${cardOuterX}`].join(" ");
      }

      return [
        ...departure,
        `H ${beforeInnerX}`,
        `Q ${cardInnerX} ${nodeY} ${cardInnerX} ${
          nodeY + verticalDirection * radius
        }`,
        `V ${beforeBottomY}`,
        `Q ${cardInnerX} ${cardBottomY} ${afterInnerX} ${cardBottomY}`,
        `H ${cardOuterX}`,
      ].join(" ");
    };

    const convergencePath = (
      sourceX: number,
      sourceY: number,
      mergeX: number,
      mergeY: number,
      trackTop: number,
      trackBottom: number,
      trackPointAtY?: (y: number) => ProjectedTrackPoint | null,
    ) => {
      const direction = mergeX >= sourceX ? 1 : -1;
      const verticalDirection = mergeY >= sourceY ? 1 : -1;
      const horizontalRoom = Math.abs(mergeX - sourceX);
      const verticalRoom = Math.abs(mergeY - sourceY);
      const radius = Math.max(2, Math.min(24, horizontalRoom * 0.24, verticalRoom * 0.46));
      const departureRadius = Math.max(2, Math.min(20, horizontalRoom * 0.18));
      const departureX = sourceX + direction * departureRadius;
      const trackSpan = Math.max(0, trackBottom - trackTop);
      const preferredApproachY = sourceY - verticalDirection * departureRadius;
      const alternateApproachY = sourceY + verticalDirection * departureRadius;
      const approachY =
        preferredApproachY >= trackTop && preferredApproachY <= trackBottom
          ? preferredApproachY
          : Math.max(trackTop, Math.min(trackBottom, alternateApproachY));
      const approachPoint = trackPointAtY?.(approachY);
      const approachX = approachPoint?.x ?? sourceX;
      const resolvedApproachY = approachPoint?.y ?? approachY;
      const departure = trackSpan > 0 && Math.abs(approachY - sourceY) > 0.5
        ? [
            `M ${approachX} ${resolvedApproachY}`,
            `Q ${sourceX} ${sourceY} ${departureX} ${sourceY}`,
          ]
        : [`M ${sourceX} ${sourceY}`, `H ${departureX}`];

      if (verticalRoom <= 4) {
        return [...departure, `H ${mergeX}`].join(" ");
      }

      const mergeColumnX = mergeX - direction * radius;

      return [
        ...departure,
        `H ${mergeColumnX - direction * radius}`,
        `Q ${mergeColumnX} ${sourceY} ${mergeColumnX} ${
          sourceY + verticalDirection * radius
        }`,
        `V ${mergeY - verticalDirection * radius}`,
        `Q ${mergeColumnX} ${mergeY} ${mergeX} ${mergeY}`,
      ].join(" ");
    };

    const drawConnector = (
      path: SVGPathElement | null,
      pathData: string,
      visible: boolean,
      visual: Pick<ProjectedTrackPoint, "opacity" | "scale"> = {
        opacity: 1,
        scale: 1,
      },
      timing: {
        drawDelay?: number;
        drawDuration?: number;
        retractDelay?: number;
        retractDuration?: number;
      } = {},
    ) => {
      if (!path) return;

      const resolvedVisible = visible && pathData.length > 0;
      if (resolvedVisible || !path.hasAttribute("d")) {
        path.setAttribute("d", pathData);
      }
      const drawDelay = reducedMotion ? 0 : timing.drawDelay ?? 0;
      const drawDuration = reducedMotion ? 0 : timing.drawDuration ?? 560;
      const retractDelay = reducedMotion ? 0 : timing.retractDelay ?? 0;
      const retractDuration = reducedMotion
        ? 0
        : timing.retractDuration ?? 560;

      path.dataset.visible = resolvedVisible ? "true" : "false";
      path.style.setProperty(
        "--connector-opacity",
        `${Math.max(0.12, visual.opacity)}`,
      );
      path.style.setProperty("--connector-draw-delay", `${drawDelay}ms`);
      path.style.setProperty("--connector-draw-duration", `${drawDuration}ms`);
      path.style.setProperty("--connector-retract-delay", `${retractDelay}ms`);
      path.style.setProperty(
        "--connector-retract-duration",
        `${retractDuration}ms`,
      );
      path.style.setProperty(
        "--connector-hide-delay",
        `${retractDelay + retractDuration}ms`,
      );
      path.style.strokeWidth = `${Math.max(1, 2 * visual.scale)}`;
    };

    const update = () => {
      frame = 0;
      const instrument = instrumentRef.current;
      const sticky = stickyRef.current;
      const scale = scaleRef.current;
      const scaleViewport = scaleViewportRef.current;
      const descriptionLane = descriptionLaneRef.current;
      const cardLane = cardLaneRef.current;
      const connectors = connectorRef.current;
      if (
        !instrument ||
        !sticky ||
        !scale ||
        !scaleViewport ||
        !descriptionLane ||
        !cardLane ||
        !connectors
      ) {
        return;
      }

      const rect = instrument.getBoundingClientRect();
      const timelineInSight =
        rect.top <= window.innerHeight * 0.82 &&
        rect.bottom >= window.innerHeight * 0.18;
      const exactYearIndex = wheelExactIndex;
      const scaleOffset =
        window.innerHeight / 2 -
        careerWheelRowHeight / 2 -
        exactYearIndex * careerWheelRowHeight;
      scale.style.transform = `translate3d(0, ${scaleOffset}px, 0)`;

      const wheelYearIndex =
        ((exactYearIndex % careerWheelSequence.length) +
          careerWheelSequence.length) %
        careerWheelSequence.length;
      const wheelTurningIndex = careerYears.length - 1;
      const wheelIsReturning = wheelYearIndex > wheelTurningIndex;
      const currentYear = wheelIsReturning
        ? 2000 + (wheelYearIndex - wheelTurningIndex)
        : 2026 - wheelYearIndex;
      const now = window.performance.now();
      const visibleTrackRuns = new Map<string, CareerWheelRun>();
      const visibleTrackRunCandidates = new Map<string, CareerWheelRun[]>();
      const visibleRunStart = exactYearIndex - careerWheelMaxDistance;
      const visibleRunEnd = exactYearIndex + careerWheelMaxDistance;

      if (timelineInSight) {
        careerTracks.forEach((track) => {
          const candidates = (careerWheelRunsByTrack.get(track.id) ?? []).filter(
            (run) =>
              run.endIndex >= visibleRunStart &&
              run.startIndex <= visibleRunEnd,
          );
          if (candidates.length > 0) {
            visibleTrackRunCandidates.set(track.id, candidates);
          }
          const containingRun = candidates.find(
            (run) =>
              exactYearIndex >= run.startIndex &&
              exactYearIndex <= run.endIndex,
          );
          const previousRun = selectedTrackRunById.get(track.id);
          const previousVisibleRun = previousRun
            ? candidates.find(
                (run) =>
                  run.startIndex === previousRun.startIndex &&
                  run.endIndex === previousRun.endIndex,
              )
            : undefined;
          const directionalRuns = candidates
            .filter((run) =>
              wheelTravelDirection >= 0
                ? run.startIndex > exactYearIndex
                : run.endIndex < exactYearIndex,
            )
            .sort((a, b) =>
              wheelTravelDirection >= 0
                ? a.startIndex - b.startIndex
                : b.endIndex - a.endIndex,
            );
          const nearestRun = [...candidates].sort((a, b) => {
            const distanceA =
              exactYearIndex < a.startIndex
                ? a.startIndex - exactYearIndex
                : exactYearIndex > a.endIndex
                  ? exactYearIndex - a.endIndex
                  : 0;
            const distanceB =
              exactYearIndex < b.startIndex
                ? b.startIndex - exactYearIndex
                : exactYearIndex > b.endIndex
                  ? exactYearIndex - b.endIndex
                  : 0;
            return distanceA - distanceB;
          })[0];
          const selectedRun =
            containingRun ??
            previousVisibleRun ??
            directionalRuns[0] ??
            nearestRun;
          if (selectedRun) {
            visibleTrackRuns.set(track.id, selectedRun);
            selectedTrackRunById.set(track.id, selectedRun);
          } else {
            selectedTrackRunById.delete(track.id);
          }
        });
      }

      const activeTracks = careerTracks.filter((track) =>
        visibleTrackRuns.has(track.id),
      );
      const activeTrackIds = new Set(activeTracks.map((track) => track.id));
      const leftTracks = activeTracks
        .filter((track) => careerTrackSideById[track.id] === "left")
        .sort(
          (a, b) =>
            Number.parseFloat(b.position) - Number.parseFloat(a.position),
        );
      const rightTracks = activeTracks
        .filter((track) => careerTrackSideById[track.id] === "right")
        .sort(
          (a, b) =>
            Number.parseFloat(a.position) - Number.parseFloat(b.position),
        );
      const activeTrackPositions = new Map<string, number>();
      const scaleWidth = scaleViewport.clientWidth;
      const scaleRect = scaleViewport.getBoundingClientRect();
      const scaleCenter = scaleWidth / 2;
      const wheelHorizonOffset = getCareerWheelProjectedOffset(
        careerWheelMaxAngle,
      );
      const wheelFadeOffset = getCareerWheelProjectedOffset(
        careerWheelMaxAngle * careerWheelFadeStartDepth,
      );
      scaleViewport.style.setProperty(
        "--wheel-horizon-top",
        `${scaleRect.height / 2 - wheelHorizonOffset}px`,
      );
      scaleViewport.style.setProperty(
        "--wheel-fade-top",
        `${scaleRect.height / 2 - wheelFadeOffset}px`,
      );
      scaleViewport.style.setProperty(
        "--wheel-fade-bottom",
        `${scaleRect.height / 2 + wheelFadeOffset}px`,
      );
      scaleViewport.style.setProperty(
        "--wheel-horizon-bottom",
        `${scaleRect.height / 2 + wheelHorizonOffset}px`,
      );
      const protectedCenterHalf = Math.min(
        Math.max(0, scaleCenter - 12),
        Math.max(72, Math.min(88, scaleWidth * 0.22)),
      );
      const minimumTrackGap = Math.max(30, Math.min(38, scaleWidth * 0.075));

      leftTracks.forEach((track, index) => {
        activeTrackPositions.set(
          track.id,
          Math.max(12, scaleCenter - protectedCenterHalf - index * minimumTrackGap),
        );
      });
      rightTracks.forEach((track, index) => {
        activeTrackPositions.set(
          track.id,
          Math.min(
            scaleWidth - 12,
            scaleCenter + protectedCenterHalf + index * minimumTrackGap,
          ),
        );
      });

      const trackProjectionSeeds = new Map<
        string,
        {
          endGlobalIndex: number;
          labels: {
            element: HTMLElement;
            labelRowIndex: number;
            run: CareerWheelRun;
          }[];
          startGlobalIndex: number;
          trackNode: HTMLElement;
        }
      >();

      careerTracks.forEach((track) => {
        const trackNode = scaleViewport.querySelector<HTMLElement>(
          `[data-instrument-track="${track.id}"]`,
        );
        const projectedCurves = scaleViewport.querySelectorAll<SVGPathElement>(
          `[data-instrument-track-curve="${track.id}"]`,
        );
        const projectedCapPaths = scaleViewport.querySelectorAll<SVGPathElement>(
          `[data-instrument-track-caps="${track.id}"]`,
        );
        const projectedRibbons = scaleViewport.querySelectorAll<SVGPathElement>(
          `[data-instrument-track-ribbon="${track.id}"]`,
        );
        const projectedLabels = scaleViewport.querySelectorAll<SVGTextElement>(
          `[data-instrument-track-label="${track.id}"]`,
        );
        if (!trackNode) return;

        const allTrackRuns = careerWheelRunsByTrack.get(track.id) ?? [];
        const candidateRuns = visibleTrackRunCandidates.get(track.id) ?? [];
        const candidateRunStarts = new Set(
          candidateRuns.map((run) => run.startIndex),
        );
        projectedCurves.forEach((path) => {
          const runStart = Number(path.dataset.instrumentTrackRun);
          if (candidateRunStarts.has(runStart)) return;
          if (path.dataset.visible !== "false") {
            path.dataset.visible = "false";
          }
        });
        projectedCapPaths.forEach((path) => {
          const runStart = Number(path.dataset.instrumentTrackRun);
          if (candidateRunStarts.has(runStart)) return;
          if (path.dataset.visible !== "false") {
            path.dataset.visible = "false";
          }
        });
        projectedRibbons.forEach((path) => {
          const runStart = Number(path.dataset.instrumentTrackRun);
          if (candidateRunStarts.has(runStart)) return;
          if (path.dataset.visible !== "false") {
            path.dataset.visible = "false";
          }
        });
        projectedLabels.forEach((label) => {
          const runStart = Number(label.dataset.instrumentTrackRun);
          if (candidateRunStarts.has(runStart)) return;
          if (label.dataset.visible !== "false") {
            label.dataset.visible = "false";
          }
        });
        const labelElements = Array.from(
          trackNode.querySelectorAll<HTMLElement>(
            "[data-instrument-track-label-copy]",
          ),
        );

        const activeRun = visibleTrackRuns.get(track.id);
        const active = activeTrackIds.has(track.id) && activeRun !== undefined;
        trackNode.dataset.active = active ? "true" : "false";
        if (!activeRun || !active) {
          labelElements.forEach((label) => {
            label.dataset.visible = "false";
          });
          return;
        }

        const startGlobalIndex = activeRun.startIndex;
        const endGlobalIndex = activeRun.endIndex;
        if (projectTracks) {
          trackNode.style.top = "0px";
          trackNode.style.height = `${
            careerWheelYears.length * careerWheelRowHeight
          }px`;
        } else {
          trackNode.style.top = `${
            startGlobalIndex * careerWheelRowHeight +
            careerWheelRowHeight / 2
          }px`;
          trackNode.style.height = `${
            Math.max(
              2,
              (endGlobalIndex - startGlobalIndex) * careerWheelRowHeight,
            )
          }px`;
        }
        trackNode.style.background = projectTracks ? "transparent" : track.color;
        if (active) {
          const targetX =
            activeTrackPositions.get(track.id) ??
            (Number.parseFloat(track.position) / 100) * scaleWidth;
          const previousTargetX = Number(trackNode.dataset.targetX);
          if (
            !Number.isFinite(previousTargetX) ||
            Math.abs(previousTargetX - targetX) > 0.5
          ) {
            laneMotionUntil = Math.max(laneMotionUntil, now + 740);
          }
          trackNode.dataset.targetX = `${targetX}`;
          trackNode.style.left = `${targetX}px`;
        }

        const visibleLabelRuns = projectTracks
          ? visibleTrackRunCandidates.get(track.id) ?? []
          : [activeRun];
        const labelRunByCopy = new Map<number, CareerWheelRun>();
        const occupiedLabelCopies = new Set<number>();
        visibleLabelRuns.forEach((run) => {
          const runIndex = allTrackRuns.findIndex(
            (candidate) =>
              candidate.startIndex === run.startIndex &&
              candidate.endIndex === run.endIndex,
          );
          const preferredCopy =
            runIndex >= 0 ? runIndex % labelElements.length : 0;
          const labelCopy = occupiedLabelCopies.has(preferredCopy)
            ? labelElements.findIndex(
                (_, index) => !occupiedLabelCopies.has(index),
              )
            : preferredCopy;
          if (labelCopy >= 0) {
            occupiedLabelCopies.add(labelCopy);
            labelRunByCopy.set(labelCopy, run);
          }
        });
        const labels = labelElements.flatMap((label, labelIndex) => {
          const run = labelRunByCopy.get(labelIndex);
          if (!run) {
            label.dataset.visible = "false";
            return [];
          }

          label.dataset.visible = "true";

          // Stay at the focus while it is inside this painted run; otherwise
          // remain pasted to the nearest endpoint and ride the cylinder away.
          const labelRowIndex = Math.max(
            run.startIndex,
            Math.min(run.endIndex, exactYearIndex),
          );
          label.style.top = projectTracks
            ? `${
                labelRowIndex * careerWheelRowHeight +
                careerWheelRowHeight / 2
              }px`
            : `${
                (labelRowIndex - startGlobalIndex) * careerWheelRowHeight
              }px`;
          return [{ element: label, labelRowIndex, run }];
        });

        trackProjectionSeeds.set(track.id, {
          endGlobalIndex,
          labels,
          startGlobalIndex,
          trackNode,
        });
      });

      scale
        .querySelectorAll<HTMLElement>("[data-instrument-year-index]")
        .forEach((yearNode) => {
          const yearIndex = Number(yearNode.dataset.instrumentYearIndex);
          const distanceFromFocus = yearIndex - exactYearIndex;
          const visual = getCareerWheelVisual(distanceFromFocus);

          yearNode.style.setProperty(
            "--wheel-rotation",
            `${visual.rotation}deg`,
          );
          yearNode.style.setProperty(
            "--wheel-y-shift",
            `${visual.yShift}px`,
          );
          yearNode.style.setProperty("--wheel-depth", `${visual.z}px`);
          yearNode.style.setProperty("--wheel-scale", `${visual.scale}`);
          yearNode.style.setProperty("--wheel-opacity", `${visual.opacity}`);
        });

      const projectedTrackGeometry = new Map<
        string,
        {
          points: ProjectedTrackPoint[];
          ribbon?: ProjectedTrackRibbonGeometry;
        }
      >();

      if (projectTracks) {
        const rowProjectionCache = new Map<string, ProjectedWheelRowPoint>();
        const getProjectedRow = (
          rowIndex: number,
          baseX: number,
        ): ProjectedWheelRowPoint => {
          const cacheKey = `${rowIndex.toFixed(3)}:${Math.round(baseX * 10)}`;
          const cached = rowProjectionCache.get(cacheKey);
          if (cached) return cached;

          const distanceFromFocus = rowIndex - exactYearIndex;
          const visual = getCareerWheelVisual(distanceFromFocus);
          const layoutCenterY =
            scaleOffset +
            rowIndex * careerWheelRowHeight +
            careerWheelRowHeight / 2;
          const point = reducedMotion
            ? {
                opacity: 1,
                rowIndex,
                scale: 1,
                x: baseX,
                y: layoutCenterY,
              }
            : {
                opacity: visual.opacity,
                rowIndex,
                scale: visual.perspectiveScale,
                x:
                  scaleCenter +
                  (baseX - scaleCenter) * visual.perspectiveScale,
                y:
                  scaleRect.height / 2 +
                  visual.y * visual.perspectiveScale,
              };
          rowProjectionCache.set(cacheKey, point);
          return point;
        };

        trackProjectionSeeds.forEach((seed, trackId) => {
          const trackRect = seed.trackNode.getBoundingClientRect();
          const baseX =
            trackRect.left - scaleRect.left + trackRect.width / 2;
          const sampleStep = 0.1;
          const runProjections = (
            visibleTrackRunCandidates.get(trackId) ?? []
          ).map((run) => {
            const visibleStartIndex = Math.max(
              run.startIndex,
              exactYearIndex - careerWheelMaxDistance,
            );
            const visibleEndIndex = Math.min(
              run.endIndex,
              exactYearIndex + careerWheelMaxDistance,
            );
            const projectRange = (rangeStart: number, rangeEnd: number) => {
              if (rangeEnd < rangeStart) return [];

              const sampleCount = Math.max(
                1,
                Math.ceil((rangeEnd - rangeStart) / sampleStep) + 1,
              );

              // Keep samples in timeline order. Screen-Y sorting is invalid
              // on a projected cylinder and would fold the painted arc.
              return Array.from({ length: sampleCount }, (_, sampleIndex) =>
                getProjectedRow(
                  Math.min(
                    rangeEnd,
                    rangeStart + sampleIndex * sampleStep,
                  ),
                  baseX,
                ),
              );
            };
            const points = projectRange(visibleStartIndex, visibleEndIndex);
            const lineOriginRow = Math.max(
              run.startIndex,
              Math.min(run.endIndex, exactYearIndex),
            );
            const projectedBranches = [
              {
                branch: "before",
                points: projectRange(
                  visibleStartIndex,
                  Math.min(visibleEndIndex, lineOriginRow),
                ),
              },
              {
                branch: "after",
                points: projectRange(
                  Math.max(visibleStartIndex, lineOriginRow),
                  visibleEndIndex,
                ),
              },
            ] as const;
            const projectedCaps = scaleViewport.querySelector<SVGPathElement>(
              `[data-instrument-track-caps="${trackId}"][data-instrument-track-run="${run.startIndex}"]`,
            );

            projectedBranches.forEach(({ branch, points: branchPoints }) => {
              const projectedCurve =
                scaleViewport.querySelector<SVGPathElement>(
                  `[data-instrument-track-curve="${trackId}"]` +
                    `[data-instrument-track-run="${run.startIndex}"]` +
                    `[data-instrument-track-branch="${branch}"]`,
                );

              if (!projectedCurve) return;

              if (branchPoints.length < 2) {
                if (projectedCurve.dataset.visible !== "false") {
                  projectedCurve.dataset.visible = "false";
                }
                return;
              }

              projectedCurve.setAttribute(
                "d",
                projectedTrackPath(branchPoints),
              );
              if (projectedCurve.dataset.visible !== "true") {
                projectedCurve.dataset.visible = "true";
              }
              projectedCurve.style.setProperty(
                "--projected-track-opacity",
                "0.88",
              );
            });

            if (projectedCaps && points.length > 0) {
              const start = points[0];
              const end = points[points.length - 1];
              const capCommands: string[] = [];
              if (Math.abs(visibleStartIndex - run.startIndex) < 0.01) {
                const cap = 6 * start.scale;
                capCommands.push(
                  `M ${start.x - cap} ${start.y} H ${start.x + cap}`,
                );
              }
              if (Math.abs(visibleEndIndex - run.endIndex) < 0.01) {
                const cap = 6 * end.scale;
                capCommands.push(
                  `M ${end.x - cap} ${end.y} H ${end.x + cap}`,
                );
              }
              projectedCaps.setAttribute("d", capCommands.join(" "));
              projectedCaps.dataset.visible =
                capCommands.length > 0 ? "true" : "false";
              projectedCaps.style.setProperty(
                "--projected-track-opacity",
                "0.88",
              );
            }

            return { points, run };
          });
          const selectedProjection = runProjections.find(
            ({ run }) =>
              run.startIndex === seed.startGlobalIndex &&
              run.endIndex === seed.endGlobalIndex,
          );
          const points = selectedProjection?.points ?? [];
          let ribbonGeometry: ProjectedTrackRibbonGeometry | undefined;

          seed.labels.forEach(({ element: label, labelRowIndex, run }) => {
            const labelVisual = reducedMotion
              ? {
                  ...getCareerWheelVisual(0),
                  opacity: 1,
                  scale: 1,
                  rotation: 0,
                  z: 0,
                }
              : getCareerWheelVisual(labelRowIndex - exactYearIndex);
            label.style.setProperty(
              "--track-wheel-rotation",
              `${labelVisual.rotation}deg`,
            );
            label.style.setProperty(
              "--track-wheel-y-shift",
              `${labelVisual.yShift}px`,
            );
            label.style.setProperty(
              "--track-wheel-depth",
              `${labelVisual.z}px`,
            );
            label.style.setProperty(
              "--track-wheel-scale",
              `${labelVisual.scale}`,
            );
            label.style.setProperty(
              "--track-wheel-opacity",
              `${labelVisual.opacity}`,
            );

            const projectedRibbon = scaleViewport.querySelector<SVGPathElement>(
              `[data-instrument-track-ribbon="${trackId}"][data-instrument-track-run="${run.startIndex}"]`,
            );
            const projectedLabelPath =
              scaleViewport.querySelector<SVGPathElement>(
                `[data-instrument-track-label-path="${trackId}"]` +
                  `[data-instrument-track-run="${run.startIndex}"]`,
              );
            const projectedLabel = scaleViewport.querySelector<SVGTextElement>(
              `[data-instrument-track-label="${trackId}"]` +
                `[data-instrument-track-run="${run.startIndex}"]`,
            );
            const projectedLabelTextPath =
              projectedLabel?.querySelector<SVGTextPathElement>("textPath") ??
              null;
            if (projectedRibbon) {
              const bodyHalfRows =
                label.offsetHeight / 2 / careerWheelRowHeight;
              const taperRows = 34 / careerWheelRowHeight;
              const ribbonStart = Math.max(
                exactYearIndex - careerWheelMaxDistance,
                labelRowIndex - bodyHalfRows - taperRows,
              );
              const ribbonEnd = Math.min(
                exactYearIndex + careerWheelMaxDistance,
                labelRowIndex + bodyHalfRows + taperRows,
              );
              const bodyStart = labelRowIndex - bodyHalfRows;
              const bodyEnd = labelRowIndex + bodyHalfRows;
              const bodyHalfWidth = Math.max(8, label.offsetWidth / 2);
              const currentRibbonGeometry: ProjectedTrackRibbonGeometry = {
                bodyEnd,
                bodyHalfWidth,
                bodyStart,
                end: ribbonEnd,
                lineHalfWidth: 1,
                start: ribbonStart,
                taperRows,
              };
              if (
                run.startIndex === seed.startGlobalIndex &&
                run.endIndex === seed.endGlobalIndex
              ) {
                ribbonGeometry = currentRibbonGeometry;
              }
              const ribbonSampleStep = 0.035;
              const ribbonSampleCount = Math.max(
                2,
                Math.ceil(
                  Math.max(0, ribbonEnd - ribbonStart) / ribbonSampleStep,
                ) + 1,
              );
              const ribbonRows = Array.from(
                { length: ribbonSampleCount },
                (_, sampleIndex) =>
                  Math.min(
                    ribbonEnd,
                    ribbonStart + sampleIndex * ribbonSampleStep,
                  ),
              );
              const centerRibbon = ribbonRows.map((rowIndex) =>
                getProjectedRow(rowIndex, baseX),
              );
              const leftRibbon = ribbonRows.map((rowIndex) => {
                const centerPoint = getProjectedRow(rowIndex, baseX);
                return getProjectedRow(
                  rowIndex,
                  baseX -
                    getProjectedRibbonHalfWidth(
                      currentRibbonGeometry,
                      rowIndex,
                      centerPoint.scale,
                    ),
                );
              });
              const rightRibbon = [...ribbonRows]
                .reverse()
                .map((rowIndex) => {
                  const centerPoint = getProjectedRow(rowIndex, baseX);
                  return getProjectedRow(
                    rowIndex,
                    baseX +
                      getProjectedRibbonHalfWidth(
                        currentRibbonGeometry,
                        rowIndex,
                        centerPoint.scale,
                      ),
                  );
                });
              const ribbonPoints = [...leftRibbon, ...rightRibbon];
              if (ribbonEnd > ribbonStart && ribbonPoints.length >= 4) {
                projectedRibbon.setAttribute(
                  "d",
                  `${ribbonPoints
                    .map(
                      (point, pointIndex) =>
                        `${pointIndex === 0 ? "M" : "L"} ${point.x} ${point.y}`,
                    )
                    .join(" ")} Z`,
                );
                if (projectedRibbon.dataset.visible !== "true") {
                  projectedRibbon.dataset.visible = "true";
                }
                projectedRibbon.style.setProperty(
                  "--projected-track-opacity",
                  "1",
                );

                if (
                  projectedLabelPath &&
                  projectedLabel &&
                  projectedLabelTextPath &&
                  centerRibbon.length >= 2
                ) {
                  projectedLabelPath.setAttribute(
                    "d",
                    projectedTrackPath(centerRibbon),
                  );

                  const getCenterlineOffset = (targetRow: number) => {
                    const clampedTarget = Math.max(
                      centerRibbon[0].rowIndex,
                      Math.min(
                        centerRibbon[centerRibbon.length - 1].rowIndex,
                        targetRow,
                      ),
                    );
                    let offset = 0;

                    for (let index = 1; index < centerRibbon.length; index += 1) {
                      const previousPoint = centerRibbon[index - 1];
                      const point = centerRibbon[index];
                      const segmentLength = Math.hypot(
                        point.x - previousPoint.x,
                        point.y - previousPoint.y,
                      );

                      if (clampedTarget >= point.rowIndex) {
                        offset += segmentLength;
                        continue;
                      }

                      const rowSpan = point.rowIndex - previousPoint.rowIndex;
                      const segmentProgress =
                        rowSpan > 0
                          ? (clampedTarget - previousPoint.rowIndex) / rowSpan
                          : 0;
                      offset +=
                        segmentLength * Math.max(0, Math.min(1, segmentProgress));
                      break;
                    }

                    return offset;
                  };
                  const measuredText = label.querySelector<HTMLElement>("b");
                  const textHalfRows =
                    Math.max(1, measuredText?.offsetHeight ?? 0) /
                    2 /
                    careerWheelRowHeight;
                  const textStart = labelRowIndex - textHalfRows;
                  const textEnd = labelRowIndex + textHalfRows;
                  const textStartOffset = getCenterlineOffset(textStart);
                  const textCenterOffset = getCenterlineOffset(labelRowIndex);
                  const textEndOffset = getCenterlineOffset(textEnd);
                  const projectedTextLength = Math.max(
                    1,
                    textEndOffset - textStartOffset,
                  );
                  const labelCenter = getProjectedRow(labelRowIndex, baseX);

                  projectedLabelTextPath.setAttribute(
                    "startOffset",
                    `${textCenterOffset}`,
                  );
                  projectedLabel.setAttribute(
                    "font-size",
                    `${8 * labelCenter.scale}`,
                  );
                  projectedLabel.setAttribute(
                    "textLength",
                    `${projectedTextLength}`,
                  );
                  if (projectedLabel.dataset.visible !== "true") {
                    projectedLabel.dataset.visible = "true";
                  }
                }
              } else {
                if (projectedRibbon.dataset.visible !== "false") {
                  projectedRibbon.dataset.visible = "false";
                }
                if (
                  projectedLabel &&
                  projectedLabel.dataset.visible !== "false"
                ) {
                  projectedLabel.dataset.visible = "false";
                }
              }
            }
          });

          projectedTrackGeometry.set(trackId, {
            points,
            ribbon: ribbonGeometry,
          });
        });
      }

      const layoutCapacity = Math.max(
        320,
        sticky.clientHeight - Math.max(150, sticky.clientHeight * 0.18),
      );
      const itemGap = 28;
      const packCentered = (
        items: { key: string; height: number }[],
      ) => {
        const positions = new Map<string, number>();
        if (items.length === 0) return positions;

        const totalHeight =
          items.reduce((total, item) => total + item.height, 0) +
          itemGap * (items.length - 1);
        let cursor = -totalHeight / 2;

        items.forEach((item) => {
          positions.set(item.key, cursor + item.height / 2);
          cursor += item.height + itemGap;
        });

        return positions;
      };
      const entryLayout = careerTimeline.map((experience, index) => {
        const narrativeYear =
          "timelineYear" in experience &&
          typeof experience.timelineYear === "number"
            ? experience.timelineYear
            : experience.from;
        const naturalY =
          (wheelIsReturning
            ? narrativeYear - currentYear
            : currentYear - narrativeYear) * careerWheelRowHeight;
        return { index, naturalY };
      });
      const entryNodes = instrument.querySelectorAll<HTMLElement>(
        "[data-timeline-entry]",
      );
      const entryCardHeights = careerTimeline.map((_, entryIndex) => {
        const node = cardLane.querySelector<HTMLElement>(
          `[data-timeline-entry="${entryIndex}"]`,
        );
        return Math.max(94, node?.getBoundingClientRect().height ?? 0);
      });
      const entryFitHeights = entryCardHeights;
      const eventPriority = [0, 2, 3, 4, 5, 6, 1];
      const eventPriorityByIndex = new Map(
        eventPriority.map((index, priority) => [index, priority]),
      );
      const activeEntryCandidates = careerTimeline
        .map((experience, index) => ({ experience, index }))
        .filter(({ experience }) => {
          const activeDuringPeriod =
            experience.from === experience.to
              ? Math.abs(currentYear - experience.from) <= 0.55
              : isRangeActiveAtYear(experience, currentYear);
          return (
            timelineInSight &&
            activeDuringPeriod &&
            activeTrackIds.has(experience.track)
          );
        })
        .sort(
          (a, b) =>
            (eventPriorityByIndex.get(a.index) ?? a.index) -
            (eventPriorityByIndex.get(b.index) ?? b.index),
        );
      const stageSeed = Math.floor(Math.abs(exactYearIndex) * 2);
      const primaryEntry = activeEntryCandidates.slice(0, 1);
      const stagedEntries = activeEntryCandidates.slice(1);
      const stagedEntryOffset =
        stagedEntries.length > 0 ? stageSeed % stagedEntries.length : 0;
      const orderedEntryCandidates = [
        ...primaryEntry,
        ...stagedEntries.slice(stagedEntryOffset),
        ...stagedEntries.slice(0, stagedEntryOffset),
      ];
      const selectedEntryIndices: number[] = [];
      let selectedEntryHeight = 0;

      orderedEntryCandidates.forEach(({ index }) => {
        const nextHeight =
          selectedEntryHeight +
          (selectedEntryIndices.length > 0 ? itemGap : 0) +
          entryFitHeights[index];
        if (
          selectedEntryIndices.length === 0 ||
          nextHeight <= layoutCapacity
        ) {
          selectedEntryIndices.push(index);
          selectedEntryHeight = nextHeight;
        }
      });

      const selectedEntrySet = new Set(selectedEntryIndices);
      const desiredVisibility = careerTimeline.map((_, index) =>
        selectedEntrySet.has(index),
      );

      desiredVisibility.forEach((visible, index) => {
        const wasVisible = entryWasVisible[index];
        if (visible) {
          entryCollisionUntil[index] = Number.POSITIVE_INFINITY;
          if (!wasVisible) {
            entryRevealAt[index] = now + revealDelay;
            cardLayoutMotionUntil = Math.max(
              cardLayoutMotionUntil,
              entryRevealAt[index] + revealMotionDuration,
            );
          }
        } else if (wasVisible) {
          entryCollisionUntil[index] = now + exitOccupancyDuration;
          entryRevealAt[index] = 0;
          cardLayoutMotionUntil = Math.max(
            cardLayoutMotionUntil,
            now + exitOccupancyDuration + layoutShiftDuration,
          );
        }

        entryWasVisible[index] = visible;
      });
      const renderedEntryVisibility = desiredVisibility.map(
        (visible, index) => visible && now >= entryRevealAt[index],
      );
      const occupiedEntryIndices = careerTimeline
        .map((_, index) => index)
        .filter(
          (index) =>
            desiredVisibility[index] || entryCollisionUntil[index] > now,
        )
        .sort(
          (a, b) =>
            (selectedEntryIndices.indexOf(a) === -1
              ? Number.MAX_SAFE_INTEGER
              : selectedEntryIndices.indexOf(a)) -
              (selectedEntryIndices.indexOf(b) === -1
                ? Number.MAX_SAFE_INTEGER
                : selectedEntryIndices.indexOf(b)) ||
            (eventPriorityByIndex.get(a) ?? a) -
              (eventPriorityByIndex.get(b) ?? b),
        );
      const laneNarrativeOffsets = careerLaneNarratives.map((narrative) => {
        const track = careerTrackById[narrative.track];
        const narrativeYear =
          "timelineYear" in narrative &&
          typeof narrative.timelineYear === "number"
            ? narrative.timelineYear
            : track.from;
        return (
          (wheelIsReturning
            ? narrativeYear - currentYear
            : currentYear - narrativeYear) * careerWheelRowHeight
        );
      });
      const leftLaneNarrativeNodes = descriptionLane.querySelectorAll<HTMLElement>(
        "[data-left-lane-narrative]",
      );
      const leftLaneHeights = careerLaneNarratives.map((_, index) => {
        const node = descriptionLane.querySelector<HTMLElement>(
          `[data-left-lane-narrative="${index}"]`,
        );
        return Math.max(108, node?.getBoundingClientRect().height ?? 0);
      });
      const selectedTrackIds = new Set(
        selectedEntryIndices.map((index) => careerTimeline[index].track),
      );
      const activeLaneCandidates = careerLaneNarratives
        .map((narrative, index) => ({ narrative, index }))
        .filter(({ narrative }) => activeTrackIds.has(narrative.track))
        .sort((a, b) => {
          const aRelevant = selectedTrackIds.has(a.narrative.track) ? 0 : 1;
          const bRelevant = selectedTrackIds.has(b.narrative.track) ? 0 : 1;
          return aRelevant - bRelevant || a.index - b.index;
        });
      const relevantLanes = activeLaneCandidates.filter(({ narrative }) =>
        selectedTrackIds.has(narrative.track),
      );
      const supportingLanes = activeLaneCandidates.filter(
        ({ narrative }) => !selectedTrackIds.has(narrative.track),
      );
      const supportingOffset =
        supportingLanes.length > 0 ? stageSeed % supportingLanes.length : 0;
      const orderedLaneCandidates = [
        ...relevantLanes,
        ...supportingLanes.slice(supportingOffset),
        ...supportingLanes.slice(0, supportingOffset),
      ];
      const selectedLaneIndices: number[] = [];
      let leftUsedHeight = 0;

      orderedLaneCandidates.forEach(({ index }) => {
        const nextHeight =
          leftUsedHeight +
          (leftUsedHeight > 0 ? itemGap : 0) +
          leftLaneHeights[index];
        if (nextHeight <= layoutCapacity) {
          selectedLaneIndices.push(index);
          leftUsedHeight = nextHeight;
        }
      });

      const selectedLaneSet = new Set(selectedLaneIndices);
      const laneDesiredVisibility = careerLaneNarratives.map((_, index) =>
        selectedLaneSet.has(index),
      );

      laneDesiredVisibility.forEach((visible, index) => {
        const wasVisible = laneWasVisible[index];
        if (visible) {
          laneCollisionUntil[index] = Number.POSITIVE_INFINITY;
          if (!wasVisible) {
            laneRevealAt[index] = now + revealDelay;
            narrativeLayoutMotionUntil = Math.max(
              narrativeLayoutMotionUntil,
              laneRevealAt[index] + revealMotionDuration,
            );
          }
        } else if (wasVisible) {
          laneCollisionUntil[index] = now + exitOccupancyDuration;
          laneRevealAt[index] = 0;
          narrativeLayoutMotionUntil = Math.max(
            narrativeLayoutMotionUntil,
            now + exitOccupancyDuration + layoutShiftDuration,
          );
        }

        laneWasVisible[index] = visible;
      });
      const renderedLaneVisibility = laneDesiredVisibility.map(
        (visible, index) => visible && now >= laneRevealAt[index],
      );
      const occupiedLanes = careerLaneNarratives
        .map((_, index) => index)
        .filter(
          (index) =>
            laneDesiredVisibility[index] || laneCollisionUntil[index] > now,
        );
      const combinedRightItems = [
        ...occupiedEntryIndices.map((index) => ({
          index,
          kind: "entry" as const,
          height: entryCardHeights[index],
        })),
      ];
      const rightPositions = packCentered(
        combinedRightItems.map((item) => ({
          key: `${item.kind}-${item.index}`,
          height: item.height,
        })),
      );
      const rightEntryPackedY = careerTimeline.map((_, index) =>
        rightPositions.get(`entry-${index}`) ?? 0,
      );
      const leftLanePositions = packCentered(
        occupiedLanes.map((index) => ({
          key: `lane-${index}`,
          height: leftLaneHeights[index],
        })),
      );
      const leftLanePackedY = careerLaneNarratives.map((_, index) =>
        leftLanePositions.get(`lane-${index}`) ?? 0,
      );

      leftLaneNarrativeNodes.forEach((node) => {
        const index = Number(node.dataset.leftLaneNarrative);
        const offset = laneNarrativeOffsets[index] ?? 0;
        const visible = renderedLaneVisibility[index] ?? false;
        node.dataset.layoutShifting =
          now < Math.max(cardLayoutMotionUntil, narrativeLayoutMotionUntil)
            ? "true"
            : "false";
        node.style.setProperty(
          "--entry-y",
          `${leftLanePackedY[index] ?? offset}px`,
        );
        node.style.setProperty(
          "--entry-reveal-y",
          visible ? "0px" : offset >= 0 ? "18px" : "-18px",
        );
        node.style.opacity = visible ? "1" : "0";
        node.dataset.exiting =
          !laneDesiredVisibility[index] && laneCollisionUntil[index] > now
            ? "true"
            : "false";
        node.style.pointerEvents = visible ? "auto" : "none";
        node.setAttribute("aria-hidden", visible ? "false" : "true");
      });

      let visibleCount = 0;

      entryNodes.forEach((node) => {
        const entryIndex = Number(node.dataset.timelineEntry);
        const entryY = rightEntryPackedY[entryIndex] ?? 0;
        const offset = entryLayout[entryIndex]?.naturalY ?? entryY;
        const visible = renderedEntryVisibility[entryIndex] ?? false;
        node.dataset.layoutShifting =
          now < cardLayoutMotionUntil ? "true" : "false";
        if (desiredVisibility[entryIndex]) {
          visibleCount += node.dataset.timelineSide === "card" ? 1 : 0;
        }

        node.style.setProperty("--entry-y", `${entryY}px`);
        node.style.setProperty(
          "--entry-reveal-y",
          visible ? "0px" : offset >= 0 ? "18px" : "-18px",
        );
        node.style.opacity = visible ? "1" : "0";
        node.dataset.exiting =
          !desiredVisibility[entryIndex] && entryCollisionUntil[entryIndex] > now
            ? "true"
            : "false";
        node.style.pointerEvents = visible ? "auto" : "none";
        node.setAttribute("aria-hidden", visible ? "false" : "true");
      });

      cardLane.dataset.visibleCount = `${Math.min(3, visibleCount)}`;

      const stickyRect = sticky.getBoundingClientRect();
      const focusY = stickyRect.height / 2;
      const scaleLeft = scaleRect.left - stickyRect.left;
      const scaleTop = scaleRect.top - stickyRect.top;
      const showConnectors = window.innerWidth > 860;
      const getProjectedTrackPoint = (
        trackId: string,
        connectionY: number,
      ): ProjectedTrackPoint | null => {
        if (!projectTracks) return null;
        const points = projectedTrackGeometry.get(trackId)?.points ?? [];
        if (points.length === 0) return null;

        const localY = connectionY - scaleTop;
        if (localY <= points[0].y) {
          return {
            ...points[0],
            x: scaleLeft + points[0].x,
            y: scaleTop + points[0].y,
          };
        }
        const last = points[points.length - 1];
        if (localY >= last.y) {
          return {
            ...last,
            x: scaleLeft + last.x,
            y: scaleTop + last.y,
          };
        }

        for (let index = 0; index < points.length - 1; index += 1) {
          const start = points[index];
          const end = points[index + 1];
          if (localY < start.y || localY > end.y) continue;
          const deltaY = Math.max(0.01, end.y - start.y);
          const progress = (localY - start.y) / deltaY;
          return {
            opacity: start.opacity + (end.opacity - start.opacity) * progress,
            rowIndex:
              typeof start.rowIndex === "number" &&
              typeof end.rowIndex === "number"
                ? start.rowIndex + (end.rowIndex - start.rowIndex) * progress
                : undefined,
            scale: start.scale + (end.scale - start.scale) * progress,
            x: scaleLeft + start.x + (end.x - start.x) * progress,
            y: scaleTop + localY,
          };
        }

        return null;
      };
      const getProjectedTrackBounds = (
        trackId: string,
        fallbackTop: number,
        fallbackBottom: number,
      ) => {
        const points = projectedTrackGeometry.get(trackId)?.points ?? [];
        if (!projectTracks || points.length === 0) {
          return { bottom: fallbackBottom, top: fallbackTop };
        }
        return {
          bottom: scaleTop + points[points.length - 1].y,
          top: scaleTop + points[0].y,
        };
      };
      const getProjectedTrackBoundaryPoint = (
        trackId: string,
        connectionY: number,
        side: "left" | "right",
      ): ProjectedTrackPoint | null => {
        const centerPoint = getProjectedTrackPoint(trackId, connectionY);
        if (!centerPoint) return null;

        const ribbon = projectedTrackGeometry.get(trackId)?.ribbon;
        const halfWidth =
          ribbon && typeof centerPoint.rowIndex === "number"
            ? getProjectedRibbonHalfWidth(
                ribbon,
                centerPoint.rowIndex,
                centerPoint.scale,
              ) * centerPoint.scale
            : 0;

        return {
          ...centerPoint,
          x: centerPoint.x + (side === "left" ? -halfWidth : halfWidth),
        };
      };
      const getTrackAnchor = (
        trackElement: HTMLElement | null,
        fallbackX: number,
        connectionY: number,
        side: "left" | "right",
        projectedPoint: ProjectedTrackPoint | null,
      ) => {
        const trackId = trackElement?.dataset.instrumentTrack;
        if (
          projectTracks &&
          trackId &&
          projectedPoint &&
          typeof projectedPoint.rowIndex === "number"
        ) {
          return (
            getProjectedTrackBoundaryPoint(trackId, connectionY, side) ??
            projectedPoint
          );
        }

        const label = trackElement?.querySelector<HTMLElement>("span");
        const labelBox = label?.getBoundingClientRect();
        const visual = projectedPoint ?? { opacity: 1, scale: 1 };
        if (!labelBox) {
          return projectedPoint ?? {
            opacity: 1,
            scale: 1,
            x: fallbackX,
            y: connectionY,
          };
        }

        const taperLength = 34 * visual.scale;
        const centerX =
          labelBox.left - stickyRect.left + labelBox.width / 2;
        const sideX =
          side === "left"
            ? labelBox.left - stickyRect.left
            : labelBox.right - stickyRect.left;
        const bodyTop = labelBox.top - stickyRect.top;
        const bodyBottom = labelBox.bottom - stickyRect.top;
        const tipTop = bodyTop - taperLength;
        const tipBottom = bodyBottom + taperLength;
        const smoothstep = (value: number) =>
          value * value * (3 - 2 * value);

        if (connectionY <= tipTop || connectionY >= tipBottom) {
          return projectedPoint ?? {
            ...visual,
            x: centerX,
            y: connectionY <= tipTop ? tipTop : tipBottom,
          };
        }

        if (connectionY < bodyTop) {
          const progress = smoothstep(
            (connectionY - tipTop) / taperLength,
          );
          return {
            ...visual,
            x: centerX + (sideX - centerX) * progress,
            y: connectionY,
          };
        }

        if (connectionY > bodyBottom) {
          const progress = smoothstep(
            (tipBottom - connectionY) / taperLength,
          );
          return {
            ...visual,
            x: centerX + (sideX - centerX) * progress,
            y: connectionY,
          };
        }

        return { ...visual, x: sideX, y: connectionY };
      };
      const getStrictTrackAnchor = (
        trackElement: HTMLElement | null,
        fallbackX: number,
        connectionY: number,
        side: "left" | "right",
        trackTop: number,
        trackBottom: number,
      ) => {
        const safeY = Math.max(trackTop, Math.min(trackBottom, connectionY));
        const trackId = trackElement?.dataset.instrumentTrack;
        const projectedPoint = trackId
          ? getProjectedTrackPoint(trackId, safeY)
          : null;
        const anchor = getTrackAnchor(
          trackElement,
          fallbackX,
          safeY,
          side,
          projectedPoint,
        );

        return {
          opacity: anchor.opacity,
          scale: anchor.scale,
          x: anchor.x,
          y: Math.max(trackTop, Math.min(trackBottom, anchor.y)),
        };
      };
      const positionConnectorNode = (
        node: SVGCircleElement | null,
        x: number,
        y: number,
        visible: boolean,
      ) => {
        if (!node) return;

        node.setAttribute("cx", `${x}`);
        node.setAttribute("cy", `${y}`);
        node.style.opacity = visible ? "1" : "0";
      };

      careerLaneNarratives.forEach((narrative, index) => {
        const track = careerTrackById[narrative.track];
        const trackNode = scaleViewport.querySelector<HTMLElement>(
          `[data-instrument-track="${narrative.track}"]`,
        );
        const trackRect = trackNode?.getBoundingClientRect();
        const fallbackTrackX =
          scaleLeft +
          scaleRect.width * (Number.parseFloat(track.position) / 100);
        const desiredConnectionY = focusY + (leftLanePackedY[index] ?? 0);
        const fallbackTrackTop = trackRect
          ? trackRect.top - stickyRect.top
          : desiredConnectionY;
        const fallbackTrackBottom = trackRect
          ? trackRect.bottom - stickyRect.top
          : desiredConnectionY;
        const { bottom: trackBottom, top: trackTop } =
          getProjectedTrackBounds(
            narrative.track,
            fallbackTrackTop,
            fallbackTrackBottom,
          );
        const projectedTrackPoint = getProjectedTrackPoint(
          narrative.track,
          desiredConnectionY,
        );
        const trackX = projectedTrackPoint
          ? projectedTrackPoint.x
          : trackRect
            ? trackRect.left - stickyRect.left + trackRect.width / 2
            : fallbackTrackX;
        const visible =
          showConnectors &&
          trackNode?.dataset.active === "true" &&
          renderedLaneVisibility[index];

        const leftNarrativeNode = descriptionLane.querySelector<HTMLElement>(
          `[data-left-lane-narrative="${index}"]`,
        );
        const leftNarrativeBox = leftNarrativeNode?.getBoundingClientRect();
        const leftConnectionY = focusY + (leftLanePackedY[index] ?? 0);
        const leftAnchor = getStrictTrackAnchor(
          trackNode ?? null,
          trackX,
          leftConnectionY,
          "left",
          trackTop,
          trackBottom,
        );
        const leftInnerX = leftNarrativeBox
          ? leftNarrativeBox.right - stickyRect.left - 0.5
          : scaleLeft;
        const leftOuterX = leftNarrativeBox
          ? leftNarrativeBox.left - stickyRect.left
          : 0;
        const leftBottomY = leftNarrativeBox
          ? leftNarrativeBox.bottom - stickyRect.top - 1
          : leftConnectionY;
        const leftPath = connectors.querySelector<SVGPathElement>(
          `[data-left-lane-connector="${index}"]`,
        );

        drawConnector(
          leftPath,
          connectorPath(
            leftAnchor.x,
            leftAnchor.y,
            leftInnerX,
            leftOuterX,
            leftBottomY,
            trackTop,
            trackBottom,
            projectTracks
              ? (y) =>
                  getProjectedTrackBoundaryPoint(
                    narrative.track,
                    y,
                    "left",
                  )
              : undefined,
          ),
          visible,
          leftAnchor,
        );
      });

      careerTimeline.forEach((experience, index) => {
        const offset = entryLayout[index]?.naturalY ?? 0;
        const track = careerTrackById[experience.track];
        const sourceTrackIds =
          "sourceTracks" in experience && Array.isArray(experience.sourceTracks)
            ? experience.sourceTracks
            : [experience.track];
        const trackPosition = Number.parseFloat(track.position) / 100;
        const trackNode = scaleViewport.querySelector<HTMLElement>(
          `[data-instrument-track="${experience.track}"]`,
        );
        const trackRect = trackNode?.getBoundingClientRect();
        const fallbackTrackTop = trackRect
          ? trackRect.top - stickyRect.top
          : focusY + offset;
        const fallbackTrackBottom = trackRect
          ? trackRect.bottom - stickyRect.top
          : focusY + offset;
        const { bottom: trackBottom, top: trackTop } =
          getProjectedTrackBounds(
            experience.track,
            fallbackTrackTop,
            fallbackTrackBottom,
          );
        const trackY = Math.max(
          trackTop,
          Math.min(trackBottom, focusY + offset),
        );
        const projectedTrackPoint = getProjectedTrackPoint(
          experience.track,
          trackY,
        );
        const trackX = projectedTrackPoint
          ? projectedTrackPoint.x
          : trackRect
            ? trackRect.left - stickyRect.left + trackRect.width / 2
            : scaleLeft + scaleRect.width * trackPosition;
        const sourceTracksAreActive = sourceTrackIds.every((sourceTrackId) => {
          const sourceTrackNode = scaleViewport.querySelector<HTMLElement>(
            `[data-instrument-track="${sourceTrackId}"]`,
          );
          return sourceTrackNode?.dataset.active === "true";
        });
        const connectorVisible =
          showConnectors &&
          renderedEntryVisibility[index] &&
          trackNode?.dataset.active === "true" &&
          sourceTracksAreActive;
        const trackRightAnchor = getStrictTrackAnchor(
          trackNode ?? null,
          trackX,
          trackY,
          "right",
          trackTop,
          trackBottom,
        );
        const cardNode = cardLane.querySelector<HTMLElement>(
          `[data-timeline-entry="${index}"]`,
        );
        const cardBox = cardNode?.getBoundingClientRect();
        const cardInnerX = cardBox
          ? cardBox.left - stickyRect.left + 0.5
          : scaleLeft + scaleRect.width;
        const cardOuterX = cardBox
          ? cardBox.right - stickyRect.left
          : stickyRect.width;
        const cardBottomY = cardBox
          ? cardBox.bottom - stickyRect.top - 1
          : focusY + rightEntryPackedY[index];
        const rightPath = connectors.querySelector<SVGPathElement>(
          `[data-connector-side="right"][data-connector-entry="${index}"]`,
        );
        const node = connectors.querySelector<SVGCircleElement>(
          `[data-connector-node="${index}"]`,
        );

        if (sourceTrackIds.length > 1) {
          const scaleRight = scaleRect.right - stickyRect.left;
          const mergeX = scaleRight + (cardInnerX - scaleRight) * 0.5;
          const mergeY = cardBottomY;
          const mergeBranchDuration = 380;
          const mergeOutputDuration = 280;
          let mergeOpacity = 1;
          let mergeScale = 1;

          sourceTrackIds.forEach((sourceTrackId) => {
            const sourceTrack = careerTrackById[sourceTrackId];
            const sourceTrackPosition = Number.parseFloat(sourceTrack.position) / 100;
            const sourceTrackNode = scaleViewport.querySelector<HTMLElement>(
              `[data-instrument-track="${sourceTrackId}"]`,
            );
            const sourceTrackRect = sourceTrackNode?.getBoundingClientRect();
            const fallbackSourceTop = sourceTrackRect
              ? sourceTrackRect.top - stickyRect.top
              : trackY;
            const fallbackSourceBottom = sourceTrackRect
              ? sourceTrackRect.bottom - stickyRect.top
              : trackY;
            const { bottom: sourceTrackBottom, top: sourceTrackTop } =
              getProjectedTrackBounds(
                sourceTrackId,
                fallbackSourceTop,
                fallbackSourceBottom,
              );
            const sourceConnectionY = Math.max(
              sourceTrackTop,
              Math.min(sourceTrackBottom, trackY),
            );
            const projectedSourcePoint = getProjectedTrackPoint(
              sourceTrackId,
              sourceConnectionY,
            );
            const sourceX = projectedSourcePoint
              ? projectedSourcePoint.x
              : sourceTrackRect
                ? sourceTrackRect.left - stickyRect.left +
                  sourceTrackRect.width / 2
                : scaleLeft + scaleRect.width * sourceTrackPosition;
            const sourceAnchor = getStrictTrackAnchor(
              sourceTrackNode ?? null,
              sourceX,
              sourceConnectionY,
              "right",
              sourceTrackTop,
              sourceTrackBottom,
            );
            const branchPath = connectors.querySelector<SVGPathElement>(
              `[data-connector-side="merge-source"][data-connector-entry="${index}"][data-connector-track="${sourceTrackId}"]`,
            );
            const sourceNode = connectors.querySelector<SVGCircleElement>(
              `[data-connector-source-node="${index}"][data-connector-track="${sourceTrackId}"]`,
            );

            drawConnector(
              branchPath,
              convergencePath(
                sourceAnchor.x,
                sourceAnchor.y,
                mergeX,
                mergeY,
                sourceTrackTop,
                sourceTrackBottom,
                projectTracks
                  ? (y) =>
                      getProjectedTrackBoundaryPoint(
                        sourceTrackId,
                        y,
                        "right",
                      )
                  : undefined,
              ),
              connectorVisible,
              sourceAnchor,
              {
                drawDuration: mergeBranchDuration,
                retractDelay: mergeOutputDuration,
                retractDuration: mergeBranchDuration,
              },
            );

            mergeOpacity = Math.min(mergeOpacity, sourceAnchor.opacity);
            mergeScale = Math.min(mergeScale, sourceAnchor.scale);

            positionConnectorNode(
              sourceNode,
              sourceAnchor.x,
              sourceAnchor.y,
              connectorVisible,
            );
          });

          drawConnector(
            rightPath,
            [
              `M ${mergeX} ${mergeY}`,
              `H ${cardOuterX}`,
            ].join(" "),
            connectorVisible,
            { opacity: mergeOpacity, scale: mergeScale },
            {
              drawDelay: mergeBranchDuration,
              drawDuration: mergeOutputDuration,
              retractDuration: mergeOutputDuration,
            },
          );

          positionConnectorNode(
            node,
            mergeX,
            mergeY,
            connectorVisible,
          );
        } else {
          drawConnector(
            rightPath,
            connectorPath(
              trackRightAnchor.x,
              trackRightAnchor.y,
              cardInnerX,
              cardOuterX,
              cardBottomY,
              trackTop,
              trackBottom,
              projectTracks
                ? (y) =>
                    getProjectedTrackBoundaryPoint(
                      experience.track,
                      y,
                      "right",
                    )
                : undefined,
            ),
            connectorVisible,
            trackRightAnchor,
          );

          positionConnectorNode(
            node,
            trackRightAnchor.x,
            trackRightAnchor.y,
            connectorVisible,
          );
        }

      });

      const nextYear =
        careerWheelSequence[
          Math.round(wheelYearIndex) % careerWheelSequence.length
        ];
      if (nextYear !== activeYearRef.current) {
        activeYearRef.current = nextYear;
        setActiveYear(nextYear);
      }

      if (collisionTimer !== null) {
        window.clearTimeout(collisionTimer);
        collisionTimer = null;
      }

      const nextAutomaticUpdate = [
        ...entryCollisionUntil,
        ...laneCollisionUntil,
        ...entryRevealAt,
        ...laneRevealAt,
        cardLayoutMotionUntil,
        narrativeLayoutMotionUntil,
      ].reduce(
        (nextRelease, releaseAt) =>
          Number.isFinite(releaseAt) && releaseAt > now
            ? Math.min(nextRelease, releaseAt)
            : nextRelease,
        Number.POSITIVE_INFINITY,
      );

      if (Number.isFinite(nextAutomaticUpdate)) {
        collisionTimer = window.setTimeout(
          requestUpdate,
          Math.max(0, nextAutomaticUpdate - now) + 20,
        );
      }

      if (
        now <
          Math.max(
            laneMotionUntil,
            cardLayoutMotionUntil,
            narrativeLayoutMotionUntil,
          ) &&
        !frame
      ) {
        frame = window.requestAnimationFrame(update);
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const handleWheel = (event: WheelEvent) => {
      const scaleViewport = scaleViewportRef.current;
      const instrument = instrumentRef.current;
      if (!scaleViewport || !instrument) return;

      const viewportRect = scaleViewport.getBoundingClientRect();
      const instrumentRect = instrument.getBoundingClientRect();
      const pointerIsOverWheel =
        event.clientX >= viewportRect.left &&
        event.clientX <= viewportRect.right &&
        event.clientY >= viewportRect.top &&
        event.clientY <= viewportRect.bottom;
      const wheelIsInSight =
        instrumentRect.top < window.innerHeight && instrumentRect.bottom > 0;

      if (!pointerIsOverWheel || !wheelIsInSight) return;

      event.preventDefault();
      const delta = Math.max(-120, Math.min(120, event.deltaY));
      if (Math.abs(delta) > 0.01) {
        wheelTravelDirection = delta > 0 ? 1 : -1;
      }
      wheelExactIndex += delta / careerWheelRowHeight;

      while (wheelExactIndex < careerWheelSequence.length * 1.35) {
        wheelExactIndex += careerWheelSequence.length;
      }
      while (wheelExactIndex > careerWheelSequence.length * 2.65) {
        wheelExactIndex -= careerWheelSequence.length;
      }

      requestUpdate();
    };

    update();
    const scaleViewport = scaleViewportRef.current;
    scaleViewport?.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (collisionTimer !== null) window.clearTimeout(collisionTimer);
      scaleViewport?.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [projectTracks]);

  const activeExperiences = careerTimeline.filter(
    (experience) => isRangeActiveAtYear(experience, activeYear),
  );

  const nearestExperience = [...careerTimeline]
    .sort((a, b) => {
      const distanceA =
        activeYear < a.from ? a.from - activeYear : activeYear > a.to ? activeYear - a.to : 0;
      const distanceB =
        activeYear < b.from ? b.from - activeYear : activeYear > b.to ? activeYear - b.to : 0;
      return distanceA - distanceB;
    })[0];

  const leadExperience =
    activeExperiences.find((experience) => !experience.parallel) ??
    activeExperiences[0] ??
    nearestExperience;
  const leadTrack = leadExperience ? careerTrackById[leadExperience.track] : careerTracks[1];
  const leadColor = leadExperience
    ? getCareerExperienceColor(leadExperience)
    : leadTrack.color;

  return (
    <div className={styles.timelineInstrument} ref={instrumentRef}>
      <div
        className={styles.timelineInstrumentSticky}
        ref={stickyRef}
        style={{ "--active-track-color": leadColor } as CSSProperties}
      >
        <div className={styles.instrumentFrame} aria-hidden="true">
          <span>CAREER RANGE / 2000—2026</span>
          <span>SCROLL TO MEASURE</span>
        </div>

        <div className={styles.instrumentDescriptions} ref={descriptionLaneRef}>
          {careerLaneNarratives.map((narrative, index) => {
            const track = careerTrackById[narrative.track];
            return (
              <article
                className={styles.instrumentDescription}
                data-left-lane-narrative={index}
                key={`${narrative.track}-left-lane-description`}
                style={{ "--card-track-color": track.color } as CSSProperties}
              >
                <span>{narrative.label} · Major practice</span>
                <p>{narrative.description}</p>
                <ul aria-label={`${narrative.label} themes`}>
                  {narrative.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div
          className={styles.instrumentScaleViewport}
          data-project-tracks={projectTracks ? "true" : "false"}
          ref={scaleViewportRef}
        >
          <svg
            aria-hidden="true"
            className={styles.instrumentProjectedTracks}
            preserveAspectRatio="none"
          >
            <g data-instrument-track-line-layer>
              {careerTracks.map((track) => (
                <g key={`${track.id}-projected-lines`}>
                  {(careerWheelRunsByTrack.get(track.id) ?? []).map((run) => (
                    <g key={`${track.id}-${run.startIndex}-${run.endIndex}-line`}>
                      {(["before", "after"] as const).map((branch) => (
                        <path
                          data-instrument-track-branch={branch}
                          data-instrument-track-curve={track.id}
                          data-instrument-track-run={run.startIndex}
                          data-visible="false"
                          key={branch}
                          pathLength="1"
                          style={
                            {
                              "--projected-track-hidden-offset":
                                branch === "before" ? -1 : 1,
                              stroke: track.color,
                            } as CSSProperties
                          }
                        />
                      ))}
                      <path
                        data-instrument-track-caps={track.id}
                        data-instrument-track-run={run.startIndex}
                        data-visible="false"
                        style={{ stroke: track.color }}
                      />
                    </g>
                  ))}
                </g>
              ))}
            </g>

            <g data-instrument-track-ribbon-layer>
              {careerTracks.map((track) => (
                <g key={`${track.id}-projected-ribbons`}>
                  {(careerWheelRunsByTrack.get(track.id) ?? []).map((run) => (
                    <path
                      data-instrument-track-ribbon={track.id}
                      data-instrument-track-run={run.startIndex}
                      data-visible="false"
                      key={`${track.id}-${run.startIndex}-${run.endIndex}-ribbon`}
                      style={{ fill: track.color }}
                    />
                  ))}
                </g>
              ))}
            </g>

            <g data-instrument-track-label-layer>
              {careerTracks.map((track) => (
                <g key={`${track.id}-projected-labels`}>
                  {(careerWheelRunsByTrack.get(track.id) ?? []).map((run) => (
                    <g
                      key={`${track.id}-${run.startIndex}-${run.endIndex}-label`}
                    >
                      <path
                        data-instrument-track-label-path={track.id}
                        data-instrument-track-run={run.startIndex}
                        id={`instrument-track-label-path-${track.id}-${run.startIndex}`}
                      />
                      <text
                        data-instrument-track-label={track.id}
                        data-instrument-track-run={run.startIndex}
                        data-visible="false"
                        lengthAdjust="spacingAndGlyphs"
                      >
                        <textPath
                          data-instrument-track-label-text-path={track.id}
                          href={`#instrument-track-label-path-${track.id}-${run.startIndex}`}
                          startOffset="0"
                          textAnchor="middle"
                        >
                          {track.label.toUpperCase()}
                        </textPath>
                      </text>
                    </g>
                  ))}
                </g>
              ))}
            </g>
          </svg>
          <div aria-hidden="true" className={styles.instrumentScale} ref={scaleRef}>
            <div className={styles.instrumentTracks}>
              {careerTracks.map((track) => {
                const pauses =
                  "pauses" in track && Array.isArray(track.pauses)
                    ? track.pauses
                    : [];
                const trackBackground = pauses.length
                  ? `linear-gradient(to bottom, ${[
                      `var(--instrument-track-color) 0`,
                      ...pauses.flatMap((pause) => {
                        const pauseStart =
                          (track.to - pause.to) * careerWheelRowHeight;
                        const pauseEnd =
                          (track.to - pause.from) * careerWheelRowHeight;
                        return [
                          `var(--instrument-track-color) ${pauseStart}px`,
                          `transparent ${pauseStart}px`,
                          `transparent ${pauseEnd}px`,
                          `var(--instrument-track-color) ${pauseEnd}px`,
                        ];
                      }),
                      `var(--instrument-track-color) 100%`,
                    ].join(", ")})`
                  : "var(--instrument-track-color)";
                const trackStyle = {
                  "--instrument-track-background": trackBackground,
                  "--instrument-track-color": track.color,
                  "--instrument-track-position": track.position,
                  "--instrument-track-top": `${
                    (2026 - track.to) * careerWheelRowHeight +
                    careerWheelRowHeight / 2
                  }px`,
                  "--instrument-track-height": `${
                    (track.to - track.from) * careerWheelRowHeight
                  }px`,
                } as CSSProperties;

                return (
                  <div
                    className={styles.instrumentTrack}
                    data-has-pauses={pauses.length > 0 ? "true" : "false"}
                    data-instrument-track={track.id}
                    key={track.id}
                    style={trackStyle}
                  >
                    {[0, 1].map((labelCopy) => (
                    <span
                      data-instrument-track-label-copy={labelCopy}
                      key={`${track.id}-label-${labelCopy}`}
                    >
                      <svg
                        aria-hidden="true"
                        className={styles.instrumentTrackTaper}
                        preserveAspectRatio="none"
                        viewBox="174.41 0 62.5 142.94"
                      >
                        <path
                          d="M614.79 201.66h-19.65c-17.73 0-35.34-3.02-52.06-8.92l-33.74-11.91c-12.04-4.25-24.72-6.42-37.49-6.42H150.43c-12.77 0-25.45 2.17-37.49 6.42L79.2 192.74c-16.72 5.9-34.32 8.92-52.06 8.92H0v8h27.14c17.73 0 35.34 3.02 52.06 8.92l33.74 11.91c12.04 4.25 24.72 6.42 37.49 6.42h321.42c12.77 0 25.45-2.17 37.49-6.42l33.74-11.91c16.72-5.9 34.32-8.92 52.06-8.92h19.65v-8Z"
                          transform="translate(0 614.79) rotate(-90)"
                        />
                      </svg>
                      <svg
                        aria-hidden="true"
                        className={`${styles.instrumentTrackTaper} ${styles.instrumentTrackTaperEnd}`}
                        preserveAspectRatio="none"
                        viewBox="174.41 0 62.5 142.94"
                      >
                        <path
                          d="M614.79 201.66h-19.65c-17.73 0-35.34-3.02-52.06-8.92l-33.74-11.91c-12.04-4.25-24.72-6.42-37.49-6.42H150.43c-12.77 0-25.45 2.17-37.49 6.42L79.2 192.74c-16.72 5.9-34.32 8.92-52.06 8.92H0v8h27.14c17.73 0 35.34 3.02 52.06 8.92l33.74 11.91c12.04 4.25 24.72 6.42 37.49 6.42h321.42c12.77 0 25.45-2.17 37.49-6.42l33.74-11.91c16.72-5.9 34.32-8.92 52.06-8.92h19.65v-8Z"
                          transform="translate(0 614.79) rotate(-90)"
                        />
                      </svg>
                      <b>{track.label}</b>
                    </span>
                    ))}
                  </div>
                );
              })}
            </div>

            {careerWheelYears.map((year, index) => (
              <div
                className={`${styles.instrumentYear} ${
                  year === activeYear ? styles.instrumentYearActive : ""
                }`}
                data-instrument-year-index={index}
                key={`${year}-${index}`}
              >
                <div className={styles.instrumentMonths}>
                  {Array.from({ length: 12 }, (_, month) => (
                    <i key={month} />
                  ))}
                </div>
                <strong>{year}</strong>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className={styles.instrumentFocusLine} />
          <div
            aria-atomic="true"
            aria-live="polite"
            className={styles.instrumentYearDial}
          >
            <strong key={activeYear}>{activeYear}</strong>
          </div>
        </div>

        <svg
          aria-hidden="true"
          className={styles.instrumentConnectors}
          preserveAspectRatio="none"
          ref={connectorRef}
        >
          <defs>
            {careerTimeline.flatMap((experience, index) => {
              const sourceTrackIds =
                "sourceTracks" in experience && Array.isArray(experience.sourceTracks)
                  ? experience.sourceTracks
                  : [];
              const experienceColor = getCareerExperienceColor(experience);

              return sourceTrackIds.map((sourceTrackId) => (
                <linearGradient
                  id={`timeline-merge-${index}-${sourceTrackId}`}
                  key={`timeline-merge-${index}-${sourceTrackId}`}
                  x1="0%"
                  x2="100%"
                  y1="0%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor={careerTrackById[sourceTrackId].color}
                  />
                  <stop offset="100%" stopColor={experienceColor} />
                </linearGradient>
              ));
            })}
          </defs>
          {careerTimeline.flatMap((experience, index) => {
            const experienceColor = getCareerExperienceColor(experience);
            const sourceTrackIds =
              "sourceTracks" in experience && Array.isArray(experience.sourceTracks)
                ? experience.sourceTracks
                : [];
            return [
              <path
                data-connector-entry={index}
                data-connector-side="right"
                key={`${experience.name}-${experience.role}-right-connector`}
                pathLength="1"
                style={{ stroke: experienceColor }}
              />,
              ...sourceTrackIds.map((sourceTrackId) => (
                <path
                  data-connector-entry={index}
                  data-connector-side="merge-source"
                  data-connector-track={sourceTrackId}
                  key={`${experience.name}-${sourceTrackId}-merge-connector`}
                  pathLength="1"
                  style={{
                    stroke: `url(#timeline-merge-${index}-${sourceTrackId})`,
                  }}
                />
              )),
            ];
          })}
          {careerLaneNarratives.map((narrative, index) => (
            <path
              data-left-lane-connector={index}
              key={`${narrative.track}-left-lane-connector`}
              pathLength="1"
              style={{ stroke: careerTrackById[narrative.track].color }}
            />
          ))}
          {careerTimeline.map((experience, index) => {
            const experienceColor = getCareerExperienceColor(experience);
            const isMerge =
              "sourceTracks" in experience &&
              Array.isArray(experience.sourceTracks) &&
              experience.sourceTracks.length > 1;
            if (isMerge) return null;

            return (
              <circle
                data-connector-node={index}
                key={`${experience.name}-${experience.role}-connector-node`}
                r="3.5"
                style={{
                  fill: experienceColor,
                  stroke: experienceColor,
                }}
              />
            );
          })}
          {careerTimeline.flatMap((experience, index) => {
            const sourceTrackIds =
              "sourceTracks" in experience &&
              Array.isArray(experience.sourceTracks) &&
              experience.sourceTracks.length > 1
                ? experience.sourceTracks
                : [];

            return sourceTrackIds.map((sourceTrackId) => (
              <circle
                data-connector-source-node={index}
                data-connector-track={sourceTrackId}
                key={`${experience.name}-${sourceTrackId}-source-node`}
                r="3.5"
                style={{
                  fill: careerTrackById[sourceTrackId].color,
                  stroke: careerTrackById[sourceTrackId].color,
                }}
              />
            ));
          })}
        </svg>

        <div className={styles.instrumentCards} ref={cardLaneRef}>
          {careerTimeline.map((experience, index) => {
            const experienceColor = getCareerExperienceColor(experience);
            return (
              <article
                className={styles.instrumentCard}
                data-timeline-entry={index}
                data-timeline-side="card"
                key={`${experience.name}-${experience.role}`}
                style={{ "--card-track-color": experienceColor } as CSSProperties}
              >
                <span>
                  {"dateLabel" in experience
                    ? experience.dateLabel
                    : `${experience.from}—${
                        experience.to === 2026 ? "Present" : experience.to
                      }${experience.parallel ? " · Parallel practice" : ""}`}
                </span>
                <h3>{experience.name}</h3>
                <p className={styles.instrumentCardRole}>{experience.role}</p>
                <p className={styles.instrumentCardDescription}>
                  {experience.description}
                </p>
                <ul
                  aria-label={`${experience.name} skills`}
                  className={styles.instrumentCardSkills}
                >
                  {experience.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

      </div>
    </div>
  );
}

const principles = [
  {
    title: "Augment, don’t replace",
    body: "Help experts do more with what they know—without making them less necessary.",
  },
  {
    title: "Foundation, not feature",
    body: "AI already shapes the logic of the product. The experience has to be designed from that reality.",
  },
  {
    title: "Context over generation",
    body: "What the product understands about the work often matters more than what it can produce.",
  },
  {
    title: "Experience earns the idea",
    body: "The interaction should fit the work, not force every capability into the same chat box.",
  },
];

type BrandMark = {
  name: string;
  src: string;
  size?: "compact" | "small" | "chevrolet-width";
};

const brandMarks: BrandMark[] = [
  { name: "Airbnb", src: "/assets/brand-logos/airbnb.svg" },
  { name: "American Express", src: "/assets/brand-logos/american-express.svg" },
  { name: "Audi", src: "/assets/brand-logos/audi.svg" },
  { name: "Burger King", src: "/assets/brand-logos/burger-king.svg" },
  {
    name: "Chevrolet",
    src: "/assets/brand-logos/chevrolet.png",
    size: "compact",
  },
  { name: "Coca-Cola", src: "/assets/brand-logos/coca-cola.svg" },
  { name: "Nike", src: "/assets/brand-logos/nike.svg" },
  { name: "Paramount", src: "/assets/brand-logos/paramount.svg" },
  {
    name: "Procter & Gamble",
    src: "/assets/brand-logos/procter-and-gamble.png",
    size: "small",
  },
  {
    name: "Sanofi",
    src: "/assets/brand-logos/sanofi.svg",
    size: "chevrolet-width",
  },
  { name: "Sony", src: "/assets/brand-logos/sony.svg" },
  { name: "Starbucks", src: "/assets/brand-logos/starbucks.svg" },
  { name: "Uber", src: "/assets/brand-logos/uber.svg" },
  { name: "United Nations", src: "/assets/brand-logos/united-nations.svg" },
  { name: "WWF", src: "/assets/brand-logos/wwf.svg" },
];

function BrandThreeCarousel({
  variant = "physical",
}: {
  variant?: "physical" | "flat";
}) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let disposed = false;
    let frame = 0;
    let renderer: import("three").WebGLRenderer | null = null;
    const cleanups: Array<() => void> = [];

    const buildScene = async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import(
        "three/examples/jsm/environments/RoomEnvironment.js"
      );
      if (disposed) return;

      const isFlat = variant === "flat";

      const scene = new THREE.Scene();
      const siteShell = stage.closest<HTMLElement>("main");
      const sceneSurface = new THREE.Color(0x191b1e);
      let lastSurface = "";
      scene.background = sceneSurface;
      const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 100);
      camera.position.set(0, 0.15, 11.2);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.68;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.className = styles.brandOrbitCanvas;
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.style.opacity = "0";
      stage.prepend(renderer.domElement);

      const refractionTarget = new THREE.WebGLRenderTarget(1, 1, {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
        depthBuffer: true,
      });
      const refractionResolution = new THREE.Vector2(1, 1);
      const refractionLensMaterials: Array<import("three").ShaderMaterial> = [];

      const environment = new RoomEnvironment();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const environmentMap = pmrem.fromScene(environment, 0.035).texture;
      scene.environment = environmentMap;

      const ambient = new THREE.HemisphereLight(0xd8d8d0, 0x080907, 0.5);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xf6f3e9, 2.25);
      keyLight.position.set(-5.2, 6.5, 8);
      keyLight.castShadow = true;
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xd6d7d0, 6, 18, 2);
      rimLight.position.set(5.2, -3.5, 5.5);
      scene.add(rimLight);

      const softLight = new THREE.PointLight(0xffffff, 3.2, 15, 2);
      softLight.position.set(-4, -2.5, 4);
      scene.add(softLight);

      const warmPrismLight = new THREE.PointLight(isFlat ? 0xf4f4ef : 0xed682c, 18, 16, 2);
      warmPrismLight.position.set(-4.8, 2.8, 4.8);
      scene.add(warmPrismLight);

      const coolPrismLight = new THREE.PointLight(isFlat ? 0xcfd2d0 : 0x5ab9ff, 14, 16, 2);
      coolPrismLight.position.set(4.6, -2.4, 4.2);
      scene.add(coolPrismLight);

      const carouselTilt = -1.18;
      const carousel = new THREE.Group();
      carousel.rotation.x = carouselTilt;
      carousel.rotation.y = 0;
      scene.add(carousel);

      const liquidCanvas = document.createElement("canvas");
      liquidCanvas.width = 256;
      liquidCanvas.height = 256;
      const liquidContext = liquidCanvas.getContext("2d");
      const liquidPixels = liquidContext?.createImageData(256, 256);
      if (liquidPixels) {
        for (let y = 0; y < 256; y += 1) {
          for (let x = 0; x < 256; x += 1) {
            const waveX =
              Math.cos(x * 0.025 + y * 0.011) * 0.52 +
              Math.cos((x - y) * 0.017) * 0.28 +
              Math.sin(y * 0.038) * 0.2;
            const waveY =
              Math.sin(y * 0.023 - x * 0.009) * 0.5 +
              Math.sin((x + y) * 0.019) * 0.3 +
              Math.cos(x * 0.036) * 0.2;
            const index = (y * 256 + x) * 4;
            liquidPixels.data[index] = 128 + waveX * 30;
            liquidPixels.data[index + 1] = 128 + waveY * 30;
            liquidPixels.data[index + 2] = 242;
            liquidPixels.data[index + 3] = 255;
          }
        }
        liquidContext?.putImageData(liquidPixels, 0, 0);
      }
      const liquidNormal = new THREE.CanvasTexture(liquidCanvas);
      liquidNormal.wrapS = THREE.RepeatWrapping;
      liquidNormal.wrapT = THREE.RepeatWrapping;
      liquidNormal.repeat.set(0.78, 0.78);
      liquidNormal.center.set(0.5, 0.5);

      const coinGeometry = new THREE.CylinderGeometry(0.49, 0.49, 0.082, 96, 2);
      coinGeometry.rotateX(Math.PI / 2);
      const celOutlineGeometry = new THREE.EdgesGeometry(coinGeometry, 28);
      const celInvisibleMaterial = new THREE.MeshBasicMaterial({
        colorWrite: false,
        depthWrite: false,
        opacity: 0,
        side: THREE.DoubleSide,
        transparent: true,
      });
      const celOutlineMaterial = new THREE.LineBasicMaterial({
        color: 0xf1f1eb,
        depthWrite: false,
        opacity: 0.92,
        toneMapped: false,
        transparent: true,
      });
      const celShadowMaterial = new THREE.LineBasicMaterial({
        color: 0x747876,
        depthWrite: false,
        opacity: 0.78,
        toneMapped: false,
        transparent: true,
      });
      const coinMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: 0.055,
        transmission: 0.92,
        transparent: true,
        opacity: 0.09,
        depthWrite: false,
        ior: 1.43,
        thickness: 0.18,
        attenuationColor: new THREE.Color(0xf4f9ff),
        attenuationDistance: 12,
        dispersion: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.055,
        normalMap: liquidNormal,
        normalScale: new THREE.Vector2(0.08, 0.08),
        clearcoatNormalMap: liquidNormal,
        clearcoatNormalScale: new THREE.Vector2(0.05, 0.05),
        envMapIntensity: 1.62,
      });
      const glassShellMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: 0.025,
        transmission: 0.96,
        transparent: true,
        opacity: 0.07,
        depthWrite: false,
        ior: 1.48,
        thickness: 0.13,
        attenuationColor: new THREE.Color(0xf8fbff),
        attenuationDistance: 10,
        dispersion: 0.12,
        clearcoat: 1,
        clearcoatRoughness: 0.025,
        normalMap: liquidNormal,
        normalScale: new THREE.Vector2(0.12, 0.12),
        clearcoatNormalMap: liquidNormal,
        clearcoatNormalScale: new THREE.Vector2(0.08, 0.08),
        envMapIntensity: 1.82,
      });
      const clearFaceMaterial = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
        colorWrite: false,
      });
      const refractionLensGeometry = new THREE.CircleGeometry(0.465, 96);
      const makeRefractionLensMaterial = () => {
        const material = new THREE.ShaderMaterial({
          uniforms: {
            tScene: { value: refractionTarget.texture },
            uResolution: { value: refractionResolution },
            uStrength: { value: 0 },
            uSurfaceLuma: { value: 0.12 },
            uSurfaceColor: { value: new THREE.Color(0x191b1e) },
            uMonochrome: { value: isFlat ? 1 : 0 },
            uPreserveSurface: { value: isFlat ? 1 : 0 },
          },
          vertexShader: `
            varying vec2 vUv;

            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            uniform sampler2D tScene;
            uniform vec2 uResolution;
            uniform float uStrength;
            uniform float uSurfaceLuma;
            uniform vec3 uSurfaceColor;
            uniform float uMonochrome;
            uniform float uPreserveSurface;
            varying vec2 vUv;

            void main() {
              vec2 lensPosition = (vUv - 0.5) * 2.0;
              float radius = length(lensPosition);
              if (radius > 1.0 || uStrength < 0.008) discard;

              vec2 screenUv = gl_FragCoord.xy / uResolution;
              float shoulder = smoothstep(0.05, 0.72, radius) *
                (1.0 - smoothstep(0.72, 1.0, radius));
              vec2 bend = lensPosition * (0.018 + shoulder * 0.055) * uStrength;
              vec2 refractedUv = clamp(screenUv - bend, vec2(0.002), vec2(0.998));
              float colorStrength = pow(clamp(uStrength, 0.0, 1.0), 0.45);
              float chroma = 0.003 * shoulder * colorStrength * (1.0 - uMonochrome);

              float red = texture2D(tScene, refractedUv + lensPosition * chroma).r;
              float green = texture2D(tScene, refractedUv).g;
              float blue = texture2D(tScene, refractedUv - lensPosition * chroma).b;
              vec3 refracted = vec3(red, green, blue);
              float refractedLuma = dot(refracted, vec3(0.2126, 0.7152, 0.0722));
              refracted = mix(refracted, vec3(refractedLuma), uMonochrome);
              float edge = 1.0 - smoothstep(0.965, 1.0, radius);
              float activation = smoothstep(0.01, 0.16, uStrength);
              // Refraction should bend the view through the glass, never
              // replace the full coin face with the (often dark) scene sample.
              float lightSurface = smoothstep(0.42, 0.82, uSurfaceLuma);
              float adaptiveOpacity = mix(0.68, 0.07, lightSurface);
              float alpha = edge * activation * adaptiveOpacity;
              float contentDifference = length(refracted - uSurfaceColor);
              float contentMask = smoothstep(0.035, 0.18, contentDifference);
              alpha *= mix(1.0, contentMask, uPreserveSurface);

              gl_FragColor = vec4(refracted, alpha);
            }
          `,
          depthTest: true,
          depthWrite: false,
          side: THREE.FrontSide,
          toneMapped: false,
          transparent: true,
        });
        refractionLensMaterials.push(material);
        return material;
      };
      const spectralRimMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uMonochrome: { value: isFlat ? 1 : 0 },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewDirection;
          varying vec2 vUv;

          void main() {
            vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vViewDirection = normalize(-viewPosition.xyz);
            vUv = uv;
            gl_Position = projectionMatrix * viewPosition;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uMonochrome;
          varying vec3 vNormal;
          varying vec3 vViewDirection;
          varying vec2 vUv;

          void main() {
            float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDirection)), 0.0), 2.55);
            float spectralShift = clamp(vNormal.x * 0.5 + 0.5 + sin(uTime * 0.28 + vNormal.y * 3.0) * 0.08, 0.0, 1.0);
            vec3 warm = vec3(0.93, 0.26, 0.08);
            vec3 cool = vec3(0.16, 0.62, 1.0);
            vec3 color = mix(warm, cool, spectralShift);
            float causticPosition = fract(vUv.x * 0.72 + vUv.y * 0.34 + uTime * 0.018);
            float caustic = exp(-pow((causticPosition - 0.5) * 5.0, 2.0));
            float causticPositionTwo = fract(vUv.y * 0.82 - vUv.x * 0.21 - uTime * 0.013);
            float causticTwo = exp(-pow((causticPositionTwo - 0.5) * 7.0, 2.0)) * 0.68;
            float liquidLight = max(caustic, causticTwo);
            vec3 causticColor = mix(cool, warm, vUv.y + sin(uTime * 0.2) * 0.1);
            vec3 finalColor = color * fresnel * 1.58 + causticColor * liquidLight * 0.88;
            finalColor = mix(finalColor, vec3(0.92, 0.93, 0.91), uMonochrome);
            float alpha = min(0.9, fresnel * 0.76 + liquidLight * 0.42);
            gl_FragColor = vec4(finalColor, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
      });
      const coins: Array<{
        root: import("three").Group;
        mesh: import("three").Mesh;
        spinFrom: number;
        spinTo: number;
        spinStarted: number;
        spinning: boolean;
        hoverSpin: number;
        glassShell: import("three").Mesh;
        spectralRim: import("three").Mesh;
        lenses: Array<import("three").Mesh>;
        logos: Array<import("three").Mesh>;
        lensMaterial: import("three").ShaderMaterial;
      }> = [];
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(10, 10);
      let hoveredIndex = -1;

      const makeLogoTexture = (brand: BrandMark) =>
        new Promise<import("three").CanvasTexture>((resolve) => {
          const textureSize = 1024;
          const canvas = document.createElement("canvas");
          canvas.width = textureSize;
          canvas.height = textureSize;
          const context = canvas.getContext("2d");
          const image = new Image();
          image.decoding = "async";
          image.onload = () => {
            if (context) {
              const sourceCanvas = document.createElement("canvas");
              sourceCanvas.width = textureSize;
              sourceCanvas.height = textureSize;
              const sourceContext = sourceCanvas.getContext("2d");
              const imageRatio = image.naturalWidth / Math.max(image.naturalHeight, 1);
              const fittedWidth =
                imageRatio >= 1 ? textureSize : textureSize * imageRatio;
              const fittedHeight =
                imageRatio >= 1 ? textureSize / imageRatio : textureSize;
              sourceContext?.drawImage(
                image,
                (textureSize - fittedWidth) / 2,
                (textureSize - fittedHeight) / 2,
                fittedWidth,
                fittedHeight,
              );
              const pixels = sourceContext?.getImageData(
                0,
                0,
                textureSize,
                textureSize,
              ).data;
              let minX = textureSize;
              let minY = textureSize;
              let maxX = 0;
              let maxY = 0;
              if (pixels) {
                for (let y = 0; y < textureSize; y += 4) {
                  for (let x = 0; x < textureSize; x += 4) {
                    if (pixels[(y * textureSize + x) * 4 + 3] < 18) continue;
                    minX = Math.min(minX, x);
                    minY = Math.min(minY, y);
                    maxX = Math.max(maxX, x);
                    maxY = Math.max(maxY, y);
                  }
                }
              }
              const detectedWidth = Math.max(1, maxX - minX + 2);
              const detectedHeight = Math.max(1, maxY - minY + 2);
              const safeBleed = Math.max(
                10,
                Math.ceil(Math.max(detectedWidth, detectedHeight) * 0.045),
              );
              const cropMinX = Math.max(0, minX - safeBleed);
              const cropMinY = Math.max(0, minY - safeBleed);
              const cropMaxX = Math.min(
                textureSize,
                maxX + safeBleed + 4,
              );
              const cropMaxY = Math.min(
                textureSize,
                maxY + safeBleed + 4,
              );
              const sourceWidth = Math.max(1, cropMaxX - cropMinX);
              const sourceHeight = Math.max(1, cropMaxY - cropMinY);
              const scale =
                brand.size === "small"
                  ? 0.52
                  : brand.size === "chevrolet-width"
                    ? 0.58
                    : brand.size === "compact"
                      ? 0.62
                      : 0.64;
              const maxWidth = canvas.width * scale;
              const maxHeight = canvas.height * scale * 0.78;
              const ratio = Math.min(
                maxWidth / sourceWidth,
                maxHeight / sourceHeight,
              );
              const width = sourceWidth * ratio;
              const height = sourceHeight * ratio;
              context.filter = "grayscale(1) brightness(1.85)";
              context.globalAlpha = 0.92;
              context.drawImage(
                sourceCanvas,
                cropMinX,
                cropMinY,
                sourceWidth,
                sourceHeight,
                (canvas.width - width) / 2,
                (canvas.height - height) / 2,
                width,
                height,
              );
            }
            const texture = new THREE.CanvasTexture(canvas);
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.anisotropy = renderer?.capabilities.getMaxAnisotropy() ?? 1;
            texture.minFilter = THREE.LinearMipmapLinearFilter;
            texture.magFilter = THREE.LinearFilter;
            texture.generateMipmaps = true;
            resolve(texture);
          };
          image.onerror = () => resolve(new THREE.CanvasTexture(canvas));
          image.src = brand.src;
        });

      await Promise.all(
        brandMarks.map(async (brand, index) => {
          const angle = (index / brandMarks.length) * Math.PI * 2;
          const root = new THREE.Group();
          root.position.set(
            Math.cos(angle) * 4,
            Math.sin(angle) * 4,
            0,
          );
          root.userData.orbitAngle = angle;

          const mesh = new THREE.Mesh(
            coinGeometry,
            isFlat
              ? [celInvisibleMaterial, celInvisibleMaterial, celInvisibleMaterial]
              : [coinMaterial, clearFaceMaterial, clearFaceMaterial],
          );
          mesh.scale.setScalar(0.985);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          root.add(mesh);

          const glassShell = new THREE.Mesh(
            coinGeometry,
            isFlat
              ? celInvisibleMaterial
              : [glassShellMaterial, clearFaceMaterial, clearFaceMaterial],
          );
          glassShell.scale.setScalar(1.018);
          glassShell.renderOrder = 1;
          root.add(glassShell);

          const refractionLensMaterial = makeRefractionLensMaterial();
          const frontLens = new THREE.Mesh(
            refractionLensGeometry,
            refractionLensMaterial,
          );
          frontLens.position.z = 0.0435;
          frontLens.renderOrder = 1.6;
          root.add(frontLens);

          const backLens = new THREE.Mesh(
            refractionLensGeometry,
            refractionLensMaterial,
          );
          backLens.position.z = -0.0435;
          backLens.rotation.y = Math.PI;
          backLens.renderOrder = 1.6;
          root.add(backLens);

          const spectralRim = new THREE.Mesh(
            coinGeometry,
            isFlat ? celInvisibleMaterial : spectralRimMaterial,
          );
          spectralRim.scale.setScalar(1.034);
          spectralRim.renderOrder = 2;
          root.add(spectralRim);

          if (isFlat) {
            const shadowOutline = new THREE.LineSegments(
              celOutlineGeometry,
              celShadowMaterial,
            );
            shadowOutline.position.set(0.022, -0.028, -0.012);
            shadowOutline.scale.setScalar(1.038);
            shadowOutline.renderOrder = 1;
            root.add(shadowOutline);

            const outline = new THREE.LineSegments(
              celOutlineGeometry,
              celOutlineMaterial,
            );
            outline.scale.setScalar(1.026);
            outline.renderOrder = 2;
            root.add(outline);
          }

          const texture = await makeLogoTexture(brand);
          const makeEngravedLogoMaterial = (map: import("three").Texture) =>
            isFlat
              ? new THREE.MeshBasicMaterial({
                  map,
                  alphaMap: map,
                  color: 0xffffff,
                  transparent: true,
                  opacity: 0.9,
                  alphaTest: 0.025,
                  depthWrite: false,
                  side: THREE.FrontSide,
                  toneMapped: false,
                })
              : new THREE.MeshPhysicalMaterial({
                  map,
                  alphaMap: map,
                  bumpMap: map,
                  bumpScale: -0.012,
                  color: 0xe7ebe8,
                  metalness: 0.06,
                  roughness: 0.2,
                  clearcoat: 0.9,
                  clearcoatRoughness: 0.08,
                  envMapIntensity: 1.65,
                  transparent: true,
                  opacity: 0.86,
                  alphaTest: 0.025,
                  depthWrite: false,
                  side: THREE.FrontSide,
                });
          const frontLogoMaterial = makeEngravedLogoMaterial(texture);
          const backLogoMaterial = makeEngravedLogoMaterial(texture);
          const logoGeometry = new THREE.PlaneGeometry(0.76, 0.76);
          const frontLogo = new THREE.Mesh(logoGeometry, frontLogoMaterial);
          frontLogo.position.z = 0.0425;
          frontLogo.renderOrder = 3;
          root.add(frontLogo);

          const backLogo = new THREE.Mesh(logoGeometry, backLogoMaterial);
          backLogo.position.z = -0.0425;
          backLogo.rotation.y = Math.PI;
          backLogo.renderOrder = 3;
          root.add(backLogo);

          root.userData.brandIndex = index;
          carousel.add(root);
          coins[index] = {
            root,
            mesh,
            spinFrom: 0,
            spinTo: 0,
            spinStarted: 0,
            spinning: false,
            hoverSpin: 0,
            glassShell,
            spectralRim,
            lenses: [frontLens, backLens],
            logos: [frontLogo, backLogo],
            lensMaterial: refractionLensMaterial,
          };
        }),
      );

      if (disposed) return;

      const resize = () => {
        if (!renderer) return;
        const width = stage.clientWidth;
        const height = stage.clientHeight;
        const mobile = width < 760;
        const compactDesktop = !mobile && width < 1500;
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.fov = mobile ? 40 : 31;
        camera.position.z = mobile ? 11.2 : compactDesktop ? 12.5 : 11.8;
        camera.updateProjectionMatrix();
        carousel.scale.setScalar(mobile ? 1 : compactDesktop ? 0.94 : 1.02);
        carousel.position.y = mobile ? 0 : compactDesktop ? 0.34 : 0.4;
        coins.forEach((coin) => {
          const angle = coin.root.userData.orbitAngle as number;
          const radiusX = mobile ? 3.35 : 3.55;
          const radiusY = mobile ? 3.35 : 3.55;
          coin.root.position.set(
            Math.cos(angle) * radiusX,
            Math.sin(angle) * radiusY,
            0,
          );
          coin.root.scale.setScalar(mobile ? 1.34 : compactDesktop ? 1.34 : 1.38);
        });
        renderer.getDrawingBufferSize(refractionResolution);
        refractionTarget.setSize(
          Math.max(1, Math.round(refractionResolution.x)),
          Math.max(1, Math.round(refractionResolution.y)),
        );
      };

      const onPointerMove = (event: PointerEvent) => {
        const bounds = stage.getBoundingClientRect();
        pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
        pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
      };

      const onPointerLeave = () => {
        pointer.set(10, 10);
        hoveredIndex = -1;
        stage.style.cursor = "";
      };

      const resizeObserver = new ResizeObserver(resize);
      let carouselVisible = true;
      const visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          carouselVisible = entry?.isIntersecting ?? true;
        },
        { rootMargin: "160px 0px" },
      );
      resizeObserver.observe(stage);
      visibilityObserver.observe(stage);
      stage.addEventListener("pointermove", onPointerMove);
      stage.addEventListener("pointerleave", onPointerLeave);
      cleanups.push(
        () => resizeObserver.disconnect(),
        () => visibilityObserver.disconnect(),
        () => stage.removeEventListener("pointermove", onPointerMove),
        () => stage.removeEventListener("pointerleave", onPointerLeave),
      );
      resize();
      renderer.render(scene, camera);
      window.requestAnimationFrame(() => {
        if (renderer && !disposed) renderer.domElement.style.opacity = "1";
      });

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const clock = new THREE.Clock();
      const inverseCarouselQuaternion = new THREE.Quaternion();
      const coinMotionQuaternion = new THREE.Quaternion();
      const coinMotionEuler = new THREE.Euler();
      const projectedCenter = new THREE.Vector3();
      const projectedEdgeX = new THREE.Vector3();
      const projectedEdgeY = new THREE.Vector3();
      const worldCenter = new THREE.Vector3();
      const worldEdgeX = new THREE.Vector3();
      const worldEdgeY = new THREE.Vector3();
      const worldQuaternion = new THREE.Quaternion();
      const faceNormal = new THREE.Vector3();
      const viewDirection = new THREE.Vector3();

      const render = (now: number) => {
        if (!carouselVisible || document.hidden) {
          if (!disposed) frame = window.requestAnimationFrame(render);
          return;
        }

        const nextSurface =
          siteShell?.style.getPropertyValue("--page-surface").trim() ?? "";
        if (nextSurface && nextSurface !== lastSurface) {
          sceneSurface.setStyle(nextSurface);
          lastSurface = nextSurface;

          if (isFlat) {
            const surfaceLuma =
              sceneSurface.r * 0.2126 +
              sceneSurface.g * 0.7152 +
              sceneSurface.b * 0.0722;
            const ink = surfaceLuma > 0.56 ? 0x16181b : 0xf1f1eb;
            const shadowInk = surfaceLuma > 0.56 ? 0x777a78 : 0x676b69;
            celOutlineMaterial.color.setHex(ink);
            celShadowMaterial.color.setHex(shadowInk);
            coins.forEach((coin) => {
              coin.logos.forEach((logo) => {
                const material = logo.material as import("three").MeshBasicMaterial;
                material.color.setHex(ink);
              });
            });
          }
        }

        const elapsed = clock.getElapsedTime();
        if (!reducedMotion) carousel.rotation.z = -elapsed * 0.11;
        if (!reducedMotion) {
          liquidNormal.offset.set(
            Math.sin(elapsed * 0.24) * 0.075,
            Math.cos(elapsed * 0.19) * 0.065,
          );
          liquidNormal.rotation = Math.sin(elapsed * 0.16) * 0.32;
        }
        if (!isFlat) spectralRimMaterial.uniforms.uTime.value = elapsed;
        inverseCarouselQuaternion.copy(carousel.quaternion).invert();

        raycaster.setFromCamera(pointer, camera);
        const intersections = raycaster.intersectObjects(
          coins.map((coin) => coin.mesh),
          false,
        );
        const nextHovered = intersections.length
          ? coins.findIndex((coin) => coin.mesh === intersections[0].object)
          : -1;

        if (nextHovered !== hoveredIndex) {
          hoveredIndex = nextHovered;
          stage.style.cursor = hoveredIndex >= 0 ? "pointer" : "";
          if (hoveredIndex >= 0) {
            const coin = coins[hoveredIndex];
            coin.spinFrom = coin.hoverSpin;
            coin.spinTo = coin.spinFrom + Math.PI * 2;
            coin.spinStarted = now;
            coin.spinning = true;
          }
        }

        coins.forEach((coin) => {
          if (coin.spinning) {
            const progress = Math.min(1, (now - coin.spinStarted) / 1150);
            const eased = 1 - Math.pow(1 - progress, 3);
            coin.hoverSpin = coin.spinFrom + (coin.spinTo - coin.spinFrom) * eased;
            if (progress === 1) coin.spinning = false;
          }

          const orbitAngle = coin.root.userData.orbitAngle as number;
          const selfTurn = reducedMotion ? orbitAngle : orbitAngle + elapsed * 0.11;
          coinMotionEuler.set(0, selfTurn + coin.hoverSpin, 0);
          coinMotionQuaternion.setFromEuler(coinMotionEuler);
          coin.root.quaternion
            .copy(inverseCarouselQuaternion)
            .multiply(coinMotionQuaternion);
        });

        scene.updateMatrixWorld(true);
        const screenCoins = coins.map((coin, index) => {
          coin.root.getWorldPosition(worldCenter);
          projectedCenter.copy(worldCenter).project(camera);
          worldEdgeX.set(0.49, 0, 0);
          coin.root.localToWorld(worldEdgeX);
          projectedEdgeX.copy(worldEdgeX).project(camera);
          worldEdgeY.set(0, 0.49, 0);
          coin.root.localToWorld(worldEdgeY);
          projectedEdgeY.copy(worldEdgeY).project(camera);
          coin.root.getWorldQuaternion(worldQuaternion);
          faceNormal.set(0, 0, 1).applyQuaternion(worldQuaternion).normalize();
          viewDirection.copy(camera.position).sub(worldCenter).normalize();
          const faceVisibility = Math.abs(faceNormal.dot(viewDirection));

          return {
            coin,
            index,
            x: projectedCenter.x,
            y: projectedCenter.y,
            radiusX: Math.max(0.008, Math.abs(projectedEdgeX.x - projectedCenter.x)),
            radiusY: Math.max(0.008, Math.abs(projectedEdgeY.y - projectedCenter.y)),
            distance: worldCenter.distanceTo(camera.position),
            faceVisibility,
            targetStrength: 0,
          };
        });

        for (let firstIndex = 0; firstIndex < screenCoins.length; firstIndex += 1) {
          for (
            let secondIndex = firstIndex + 1;
            secondIndex < screenCoins.length;
            secondIndex += 1
          ) {
            const first = screenCoins[firstIndex];
            const second = screenCoins[secondIndex];
            const radiusX = first.radiusX + second.radiusX;
            const radiusY = first.radiusY + second.radiusY;
            const normalizedDistance = Math.hypot(
              (first.x - second.x) / radiusX,
              (first.y - second.y) / radiusY,
            );
            if (normalizedDistance >= 1.06) continue;

            const front = first.distance < second.distance ? first : second;
            const overlap = 1 - normalizedDistance / 1.06;
            const overlapResponse = Math.pow(overlap, 0.72);
            const visibleFace = Math.min(
              1,
              Math.max(0, (front.faceVisibility - 0.14) / 0.76),
            );
            const angleResponse =
              visibleFace * visibleFace * (3 - 2 * visibleFace);
            front.targetStrength = Math.max(
              front.targetStrength,
              Math.min(0.82, overlapResponse * angleResponse * 0.82),
            );
          }
        }

        [...screenCoins]
          .sort((first, second) => second.distance - first.distance)
          .forEach(({ coin }, depthIndex) => {
            const baseOrder = depthIndex * 10;
            coin.mesh.renderOrder = baseOrder;
            coin.glassShell.renderOrder = baseOrder + 1;
            coin.spectralRim.renderOrder = baseOrder + 3;
            coin.lenses.forEach((lens) => {
              lens.renderOrder = baseOrder + 4;
            });
            coin.logos.forEach((logo) => {
              logo.renderOrder = baseOrder + 5;
            });
          });

        screenCoins.forEach(({ coin, targetStrength }) => {
          const currentStrength = coin.lensMaterial.uniforms.uStrength.value as number;
          coin.lensMaterial.uniforms.uStrength.value =
            currentStrength + (targetStrength - currentStrength) * 0.055;
          const surfaceLuma =
            sceneSurface.r * 0.2126 +
            sceneSurface.g * 0.7152 +
            sceneSurface.b * 0.0722;
          coin.lensMaterial.uniforms.uSurfaceLuma.value = surfaceLuma;
          const surfaceColor = coin.lensMaterial.uniforms.uSurfaceColor
            .value as import("three").Color;
          if (isFlat) {
            surfaceColor.setRGB(surfaceLuma, surfaceLuma, surfaceLuma);
          } else {
            surfaceColor.copy(sceneSurface);
          }
        });

        if (renderer) {
          const hasRefraction = screenCoins.some(
            ({ coin }) =>
              (coin.lensMaterial.uniforms.uStrength.value as number) >= 0.008,
          );
          coins.forEach((coin) => {
            coin.lenses.forEach((lens) => {
              lens.visible = false;
            });
            coin.logos.forEach((logo) => {
              logo.visible = true;
              const material = logo.material as import("three").MeshPhysicalMaterial;
              material.opacity = isFlat ? 0.9 : 0.86;
            });
          });

        if (hasRefraction) {
          renderer.setRenderTarget(refractionTarget);
          renderer.clear();
          renderer.render(scene, camera);
        }
          renderer.setRenderTarget(null);
          coins.forEach((coin) => {
            const strength = coin.lensMaterial.uniforms.uStrength.value as number;
            const transition = Math.min(
              1,
              Math.max(0, (strength - 0.01) / 0.15),
            );
            const easedTransition =
              transition * transition * (3 - 2 * transition);
            coin.lenses.forEach((lens) => {
              lens.visible = true;
            });
            coin.logos.forEach((logo) => {
              const material = logo.material as import("three").MeshPhysicalMaterial;
              const baseOpacity = isFlat ? 0.9 : 0.86;
              material.opacity = baseOpacity * (1 - easedTransition);
              logo.visible = material.opacity > 0.002;
            });
          });
          renderer.render(scene, camera);
        }
        if (!disposed) frame = window.requestAnimationFrame(render);
      };

      frame = window.requestAnimationFrame(render);

      cleanups.push(() => {
        window.cancelAnimationFrame(frame);
        coinGeometry.dispose();
        celOutlineGeometry.dispose();
        refractionLensGeometry.dispose();
        coinMaterial.dispose();
        celInvisibleMaterial.dispose();
        celOutlineMaterial.dispose();
        celShadowMaterial.dispose();
        glassShellMaterial.dispose();
        clearFaceMaterial.dispose();
        spectralRimMaterial.dispose();
        liquidNormal.dispose();
        environmentMap.dispose();
        environment.dispose();
        pmrem.dispose();
        coins.forEach((coin) => {
          coin.root.traverse((object) => {
            if (!(object instanceof THREE.Mesh)) return;
            if (
              object.geometry !== coinGeometry &&
              object.geometry !== refractionLensGeometry
            ) {
              object.geometry.dispose();
            }
            const materials = Array.isArray(object.material)
              ? object.material
              : [object.material];
            materials.forEach((material) => {
              if (
                material !== coinMaterial &&
                material !== celInvisibleMaterial &&
                material !== celOutlineMaterial &&
                material !== celShadowMaterial &&
                material !== glassShellMaterial &&
                material !== clearFaceMaterial &&
                !refractionLensMaterials.includes(
                  material as import("three").ShaderMaterial,
                ) &&
                material !== spectralRimMaterial
              ) {
                const mapped = material as import("three").MeshStandardMaterial;
                mapped.map?.dispose();
                material.dispose();
              }
            });
          });
        });
        refractionLensMaterials.forEach((material) => material.dispose());
        refractionTarget.dispose();
        renderer?.dispose();
        renderer?.domElement.remove();
      });
    };

    void buildScene();
    return () => {
      disposed = true;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [variant]);

  return (
    <div
      className={styles.brandOrbitField}
      ref={stageRef}
      aria-label="Brand carousel"
      data-carousel-geometry={variant === "flat" ? "cel-volume" : "physical-3d"}
    >
      <span className={styles.srOnly}>
        {brandMarks.map((brand) => brand.name).join(", ")}
      </span>
    </div>
  );
}

const faqs = [
  {
    question: "What do you do, exactly?",
    answer:
      "I lead product design where intelligence changes how work gets done or decisions get made. I define its role, shape how people interact with it, and turn that direction into something teams can test and build.",
  },
  {
    question: "Do you lead or make?",
    answer:
      "Both, for a reason. I set the direction and align the team, then stay close to the critical flows and prototypes. Making is how I expose assumptions early—not an attempt to be every design discipline.",
  },
  {
    question: "What kind of opportunity are you open to?",
    answer:
      "Senior product design and design leadership roles, plus selected freelance engagements where the hard part is defining how an intelligent product should work for people.",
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
  const energyLayerRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const backgroundField = backgroundRef.current;
    const energyLayer = energyLayerRef.current;
    const accentField = accentRef.current;
    const flow = backgroundField?.parentElement;
    if (
      !backgroundField ||
      !energyLayer ||
      !accentField ||
      !flow
    )
      return;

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
    let accentCycle = -1;
    let activeAccents: { index: number; character: string }[] = [];
    let characterEnergy = new Float32Array(0);
    let currentRows: string[] = [];
    let cellWidth = 8;
    let cellHeight = 10;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let lastPointerAt = 0;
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
      characterEnergy = new Float32Array(cols * rows);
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
      characterEnergy = new Float32Array(cols * rows);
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

      cellWidth = cell.width;
      cellHeight = cell.height;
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

      const renderedBackground = backgroundRows.join("\n");
      currentRows = backgroundRows;
      backgroundField.textContent = renderedBackground;
      const backgroundBounds = backgroundField.getBoundingClientRect();
      energyLayer.style.height = `${backgroundBounds.height}px`;
      energyLayer.style.width = `${backgroundBounds.width}px`;

      const energizedCharacters = document.createDocumentFragment();

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const index = y * cols + x;
          const energy = characterEnergy[index] * 0.945;
          characterEnergy[index] = energy < 0.008 ? 0 : energy;
          const character = currentRows[y]?.[x];
          if (!character || character === " " || energy < 0.008) continue;

          const energizedCharacter = document.createElement("span");
          energizedCharacter.textContent = character;
          energizedCharacter.style.left = `${x * cellWidth}px`;
          energizedCharacter.style.opacity = `${Math.min(
            1,
            energy * 1.15,
          )}`;
          energizedCharacter.style.top = `${y * cellHeight}px`;
          energizedCharacters.appendChild(energizedCharacter);
        }
      }
      energyLayer.replaceChildren(energizedCharacters);

      const nextAccentCycle = Math.floor(time / 48);
      if (nextAccentCycle !== accentCycle) {
        accentCycle = nextAccentCycle;
        const candidates: { index: number; character: string }[] = [];

        backgroundRows.forEach((row, y) => {
          Array.from(row).forEach((character, x) => {
            if (character !== " ") {
              candidates.push({ index: y * cols + x, character });
            }
          });
        });

        const accentCount = Math.min(
          candidates.length,
          8 + Math.floor(hash(accentCycle, cols, rows) * 13),
        );
        activeAccents = [];

        for (let accentIndex = 0; accentIndex < accentCount; accentIndex++) {
          const available = candidates.filter(
            (candidate) =>
              !activeAccents.some((accent) => accent.index === candidate.index),
          );
          if (!available.length) break;

          const pick = Math.floor(
            hash(accentCycle + accentIndex * 29, rows, cols + accentIndex) *
              available.length,
          );
          activeAccents.push(available[pick]);
        }
      }

      const accentRows = Array.from({ length: rows }, () =>
        Array(cols).fill(" "),
      );
      activeAccents.forEach(({ index, character }) => {
        const y = Math.floor(index / cols);
        const x = index % cols;
        if (accentRows[y]?.[x] !== undefined) accentRows[y][x] = character;
      });
      accentField.textContent = accentRows
        .map((row) => row.join(""))
        .join("\n");

      time += pulseSpeed;
      frameId = requestAnimationFrame(render);
    };

    const updateCursorInfluence = (event: PointerEvent) => {
      const flowBounds = flow.getBoundingClientRect();
      const isInside =
        event.clientX >= flowBounds.left &&
        event.clientX <= flowBounds.right &&
        event.clientY >= flowBounds.top &&
        event.clientY <= flowBounds.bottom;

      const now = performance.now();
      const elapsed = Math.max(8, now - lastPointerAt);
      const previousPointerX = lastPointerX;
      const previousPointerY = lastPointerY;
      const distance =
        lastPointerAt === 0
          ? 0
          : Math.hypot(
              event.clientX - lastPointerX,
              event.clientY - lastPointerY,
            );
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      lastPointerAt = now;

      if (!isInside || !characterEnergy.length || distance < 0.3) return;

      const fieldBounds = backgroundField.getBoundingClientRect();
      const gridX = (event.clientX - fieldBounds.left) / cellWidth;
      const gridY = (event.clientY - fieldBounds.top) / cellHeight;
      const previousGridX =
        (previousPointerX - fieldBounds.left) / cellWidth;
      const previousGridY =
        (previousPointerY - fieldBounds.top) / cellHeight;
      const speed = Math.min(1, (distance / elapsed) * 7);
      const strokeWidth = 1.4 + speed * 2.4;
      const intensity = 0.24 + speed * 0.76;
      const segmentX = gridX - previousGridX;
      const segmentY = gridY - previousGridY;
      const segmentLengthSquared =
        segmentX * segmentX + segmentY * segmentY;
      const minX = Math.max(
        0,
        Math.floor(Math.min(previousGridX, gridX) - strokeWidth),
      );
      const maxX = Math.min(
        cols - 1,
        Math.ceil(Math.max(previousGridX, gridX) + strokeWidth),
      );
      const minY = Math.max(
        0,
        Math.floor(Math.min(previousGridY, gridY) - strokeWidth),
      );
      const maxY = Math.min(
        rows - 1,
        Math.ceil(Math.max(previousGridY, gridY) + strokeWidth),
      );

      for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
          const projection =
            segmentLengthSquared > 0
              ? Math.max(
                  0,
                  Math.min(
                    1,
                    ((x - previousGridX) * segmentX +
                      (y - previousGridY) * segmentY) /
                      segmentLengthSquared,
                  ),
                )
              : 1;
          const closestX = previousGridX + segmentX * projection;
          const closestY = previousGridY + segmentY * projection;
          const normalizedDistance =
            Math.hypot(x - closestX, y - closestY) / strokeWidth;
          if (normalizedDistance > 1) continue;

          const crossSection =
            normalizedDistance <= 0.34
              ? 1
              : Math.pow((1 - normalizedDistance) / 0.66, 3.4);
          const energy =
            intensity * crossSection;
          const index = y * cols + x;
          characterEnergy[index] = Math.min(
            1,
            characterEnergy[index] + energy,
          );
        }
      }
    };

    logo.addEventListener("load", buildLogoMask);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", updateCursorInfluence, {
      passive: true,
    });
    resize();
    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", updateCursorInfluence);
      logo.removeEventListener("load", buildLogoMask);
      backgroundField.textContent = "";
      energyLayer.replaceChildren();
      accentField.textContent = "";
    };
  }, [logoPlacement, useAbstractGlyphs]);

  return (
    <div className={styles.heroBinaryFlow} aria-hidden="true">
      <div ref={backgroundRef} className={`${styles.heroBinaryField} ${styles.heroBinaryBackground}`} />
      <div
        ref={energyLayerRef}
        className={`${styles.heroBinaryField} ${styles.heroBinaryEnergy}`}
      />
      <div
        ref={accentRef}
        className={`${styles.heroBinaryField} ${styles.heroBinaryAccent}`}
      />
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

function HeroGlassLogo3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let frame = 0;
    let renderer: import("three").WebGLRenderer | null = null;
    const disposables: Array<{ dispose: () => void }> = [];

    const build = async () => {
      const THREE = await import("three");
      const { SVGLoader } = await import("three/examples/jsm/loaders/SVGLoader.js");
      const { RoomEnvironment } = await import(
        "three/examples/jsm/environments/RoomEnvironment.js"
      );
      const svgText = await fetch("/assets/ryy-signature.svg").then((response) =>
        response.text(),
      );
      if (disposed) return;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x101214);

      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
      camera.position.set(0, 0.05, 7.5);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.domElement.className = styles.heroGlassCanvas;
      renderer.domElement.setAttribute("aria-hidden", "true");
      mount.appendChild(renderer.domElement);

      const environment = new RoomEnvironment();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const environmentMap = pmrem.fromScene(environment, 0.04).texture;
      scene.environment = environmentMap;
      disposables.push(environment, pmrem, environmentMap);

      scene.add(new THREE.HemisphereLight(0xdce9f2, 0x070807, 1.25));

      const keyLight = new THREE.DirectionalLight(0xffffff, 4.4);
      keyLight.position.set(-4.8, 5.4, 7);
      scene.add(keyLight);

      const warmLight = new THREE.PointLight(0xed682c, 28, 16, 2);
      warmLight.position.set(-3.8, -1.8, 4.2);
      scene.add(warmLight);

      const coolLight = new THREE.PointLight(0x5ab9ff, 24, 16, 2);
      coolLight.position.set(4.1, 1.7, 4.4);
      scene.add(coolLight);

      const backdropMaterial = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec2 vUv;

          void main() {
            vec2 uv = vUv;
            vec3 base = vec3(0.035, 0.043, 0.052);
            vec2 warmCenter = vec2(0.30 + sin(uTime * 0.18) * 0.035, 0.34);
            vec2 coolCenter = vec2(0.72 + cos(uTime * 0.16) * 0.04, 0.62);
            float warmGlow = exp(-dot(uv - warmCenter, uv - warmCenter) * 13.0);
            float coolGlow = exp(-dot(uv - coolCenter, uv - coolCenter) * 12.0);
            float ribbon = exp(-pow((uv.y - 0.52 - sin(uv.x * 8.0 + uTime * 0.22) * 0.055) * 8.0, 2.0));
            vec3 color = base;
            color += vec3(0.92, 0.21, 0.055) * warmGlow * 0.34;
            color += vec3(0.08, 0.43, 0.88) * coolGlow * 0.32;
            color += mix(vec3(0.95, 0.25, 0.06), vec3(0.10, 0.56, 1.0), uv.x) * ribbon * 0.055;
            gl_FragColor = vec4(color, 1.0);
          }
        `,
        depthWrite: false,
      });
      const backdropGeometry = new THREE.PlaneGeometry(14, 8);
      const backdrop = new THREE.Mesh(backdropGeometry, backdropMaterial);
      backdrop.position.z = -3.4;
      scene.add(backdrop);
      disposables.push(backdropGeometry, backdropMaterial);

      const liquidCanvas = document.createElement("canvas");
      liquidCanvas.width = 256;
      liquidCanvas.height = 256;
      const liquidContext = liquidCanvas.getContext("2d");
      const liquidPixels = liquidContext?.createImageData(256, 256);
      if (liquidPixels) {
        for (let y = 0; y < 256; y += 1) {
          for (let x = 0; x < 256; x += 1) {
            const waveX =
              Math.cos(x * 0.025 + y * 0.011) * 0.52 +
              Math.cos((x - y) * 0.017) * 0.28 +
              Math.sin(y * 0.038) * 0.2;
            const waveY =
              Math.sin(y * 0.023 - x * 0.009) * 0.5 +
              Math.sin((x + y) * 0.019) * 0.3 +
              Math.cos(x * 0.036) * 0.2;
            const pixel = (y * 256 + x) * 4;
            liquidPixels.data[pixel] = 128 + waveX * 30;
            liquidPixels.data[pixel + 1] = 128 + waveY * 30;
            liquidPixels.data[pixel + 2] = 242;
            liquidPixels.data[pixel + 3] = 255;
          }
        }
        liquidContext?.putImageData(liquidPixels, 0, 0);
      }

      const liquidNormal = new THREE.CanvasTexture(liquidCanvas);
      liquidNormal.wrapS = THREE.RepeatWrapping;
      liquidNormal.wrapT = THREE.RepeatWrapping;
      liquidNormal.repeat.set(0.8, 0.8);
      disposables.push(liquidNormal);

      const faceMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: 0.055,
        transmission: 0.88,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        ior: 1.48,
        thickness: 1.35,
        attenuationColor: new THREE.Color(0xdff4ff),
        attenuationDistance: 3.2,
        dispersion: 0.2,
        clearcoat: 1,
        clearcoatRoughness: 0.025,
        normalMap: liquidNormal,
        normalScale: new THREE.Vector2(0.3, 0.3),
        clearcoatNormalMap: liquidNormal,
        clearcoatNormalScale: new THREE.Vector2(0.18, 0.18),
        envMapIntensity: 3.1,
        side: THREE.DoubleSide,
      });
      const edgeMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xbcddea,
        metalness: 0,
        roughness: 0.09,
        transmission: 0.56,
        transparent: true,
        opacity: 0.82,
        ior: 1.5,
        thickness: 0.9,
        attenuationColor: new THREE.Color(0x78bfe5),
        attenuationDistance: 2.8,
        dispersion: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        envMapIntensity: 3.2,
        side: THREE.DoubleSide,
      });
      const spectralMaterial = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewDirection;
          varying vec2 vUv;

          void main() {
            vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vViewDirection = normalize(-viewPosition.xyz);
            vUv = uv;
            gl_Position = projectionMatrix * viewPosition;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec3 vNormal;
          varying vec3 vViewDirection;
          varying vec2 vUv;

          void main() {
            float facing = abs(dot(normalize(vNormal), normalize(vViewDirection)));
            float fresnel = pow(1.0 - facing, 2.15);
            float spectralShift = clamp(vNormal.x * 0.5 + 0.5 + sin(uTime * 0.34 + vNormal.y * 4.0) * 0.1, 0.0, 1.0);
            vec3 warm = vec3(1.0, 0.21, 0.035);
            vec3 cool = vec3(0.08, 0.58, 1.0);
            vec3 spectrum = mix(warm, cool, spectralShift);
            float causticA = exp(-pow((fract(vUv.x * 0.74 + vUv.y * 0.31 + uTime * 0.022) - 0.5) * 6.0, 2.0));
            float causticB = exp(-pow((fract(vUv.y * 0.9 - vUv.x * 0.24 - uTime * 0.016) - 0.5) * 8.0, 2.0));
            float caustic = max(causticA, causticB * 0.72);
            vec3 color = spectrum * fresnel * 1.85 + mix(cool, warm, vUv.y) * caustic * 0.72;
            float alpha = min(0.92, fresnel * 0.88 + caustic * 0.34);
            gl_FragColor = vec4(color, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
      disposables.push(faceMaterial, edgeMaterial, spectralMaterial);

      const parsed = new SVGLoader().parse(svgText);
      const composition = new THREE.Group();
      const horizontalPair = new THREE.Group();
      const logo = new THREE.Group();
      const logoContent = new THREE.Group();
      logo.add(logoContent);
      horizontalPair.add(logo);
      composition.add(horizontalPair);
      scene.add(composition);

      parsed.paths.forEach((path) => {
        SVGLoader.createShapes(path).forEach((shape) => {
          const geometry = new THREE.ExtrudeGeometry(shape, {
            depth: 13,
            bevelEnabled: true,
            bevelSegments: 8,
            bevelSize: 1.5,
            bevelThickness: 2.2,
            curveSegments: 28,
            steps: 2,
          });
          geometry.computeVertexNormals();
          disposables.push(geometry);
          logoContent.add(new THREE.Mesh(geometry, [faceMaterial, edgeMaterial]));
          const spectralMesh = new THREE.Mesh(geometry, spectralMaterial);
          spectralMesh.position.z = 0.18;
          logoContent.add(spectralMesh);
        });
      });

      const bounds = new THREE.Box3().setFromObject(logoContent);
      const center = bounds.getCenter(new THREE.Vector3());
      logoContent.position.set(-center.x, -center.y, -center.z);
      logo.scale.set(0.0125, -0.0125, 0.0125);
      logo.position.x = 1.66;
      logo.rotation.x = -0.06;

      const leftLogo = logo.clone(true);
      leftLogo.position.x = -1.66;
      leftLogo.scale.x *= -1;
      horizontalPair.add(leftLogo);

      const secondPair = horizontalPair.clone(true);
      secondPair.rotation.y = Math.PI / 3;
      composition.add(secondPair);

      const thirdPair = horizontalPair.clone(true);
      thirdPair.rotation.y = (Math.PI * 2) / 3;
      composition.add(thirdPair);
      composition.position.y = -1.08;

      const resize = () => {
        if (!renderer) return;
        const width = Math.max(1, mount.clientWidth);
        const height = Math.max(1, mount.clientHeight);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const clock = new THREE.Clock();
      const render = () => {
        if (disposed || !renderer) return;
        const elapsed = clock.getElapsedTime();
        const rotation = reducedMotion.matches ? 0.38 : elapsed * 0.48;
        composition.rotation.y = rotation;
        liquidNormal.offset.x = elapsed * 0.012;
        liquidNormal.offset.y = elapsed * -0.009;
        backdropMaterial.uniforms.uTime.value = elapsed;
        spectralMaterial.uniforms.uTime.value = elapsed;
        warmLight.position.x = -3.8 + Math.sin(elapsed * 0.55) * 1.2;
        coolLight.position.y = 1.7 + Math.cos(elapsed * 0.48) * 0.8;
        renderer.render(scene, camera);
        frame = window.requestAnimationFrame(render);
      };

      resize();
      window.addEventListener("resize", resize);
      disposables.push({ dispose: () => window.removeEventListener("resize", resize) });
      render();
    };

    build();

    return () => {
      disposed = true;
      if (frame) window.cancelAnimationFrame(frame);
      disposables.forEach((item) => item.dispose());
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return <div className={styles.heroGlassLogoMount} ref={mountRef} />;
}

function ScrollHighlightText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(false);
  const [accentActive, setAccentActive] = useState(false);

  const insightStart = text.indexOf("insights");
  const finalSentence =
  "Then I turn those insights into a clear path towards a product people can use.";
  const finalStart = text.indexOf(finalSentence);
  const accentIndices = [
    ...Array.from({ length: Math.max(0, "insights".length) }, (_, index) =>
      insightStart + index,
    ),
    ...Array.from({ length: Math.max(0, finalSentence.length) }, (_, index) =>
      finalStart + index,
    ),
  ].filter((index) => index >= 0 && text[index] !== " ");
  const accentOrder = new Map(
    accentIndices.map((characterIndex, index) => [characterIndex, index]),
  );

  useEffect(() => {
    const paragraph = paragraphRef.current;
    if (!paragraph) return;

    const characters = Array.from(
      paragraph.querySelectorAll<HTMLElement>("[data-scroll-char]"),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let accentTimer = 0;
    const prepareReveal = () => {
      const bounds = paragraph.getBoundingClientRect();
      const diagonalWeight = 0.38;
      const diagonalRange =
        bounds.height + Math.max(bounds.width, 1) * diagonalWeight;

      characters.forEach((character) => {
        const characterBounds = character.getBoundingClientRect();
        const horizontalPosition = characterBounds.left - bounds.left;
        const verticalPosition = characterBounds.top - bounds.top;
        const characterStart =
          (verticalPosition + horizontalPosition * diagonalWeight) /
          diagonalRange;
        character.style.setProperty(
          "--auto-reveal-delay",
          `${Math.round(characterStart * 900)}ms`,
        );
      });
    };

    prepareReveal();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.42) return;
        setActive(true);
        if (reducedMotion.matches) {
          setAccentActive(true);
        } else {
          accentTimer = window.setTimeout(() => setAccentActive(true), 1450);
        }
        observer.disconnect();
      },
      { threshold: [0.42, 0.55] },
    );
    observer.observe(paragraph);
    window.addEventListener("resize", prepareReveal);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", prepareReveal);
      window.clearTimeout(accentTimer);
    };
  }, [text]);

  let characterOffset = 0;

  return (
    <p
      ref={paragraphRef}
      className={`${className ?? ""} ${active ? styles.scrollHighlightActive : ""} ${
        accentActive ? styles.scrollHighlightAccentActive : ""
      }`}
      aria-label={text}
      data-scroll-highlight
    >
      <span aria-hidden="true">
        {text.split(" ").map((word, wordIndex, words) => {
          const wordStart = characterOffset;
          characterOffset += word.length + 1;

          return (
            <span key={`${word}-${wordIndex}`}>
              <span className={styles.scrollHighlightWord}>
                {Array.from(word).map((character, characterIndex) => {
                  const globalIndex = wordStart + characterIndex;
                  const order = accentOrder.get(globalIndex);

                  return (
                    <span
                      className={`${styles.scrollHighlightCharacter} ${
                        order !== undefined ? styles.scrollHighlightAccent : ""
                      }`}
                      data-scroll-char
                      key={`${character}-${characterIndex}`}
                      style={
                        order !== undefined
                          ? { animationDelay: `${order * 22}ms` }
                          : undefined
                      }
                    >
                      {character}
                    </span>
                  );
                })}
              </span>
              {wordIndex < words.length - 1 ? " " : null}
            </span>
          );
        })}
      </span>
    </p>
  );
}

function TyperWord({
  active = true,
  delay,
  word,
}: {
  active?: boolean;
  delay: number;
  word: string;
}) {
  const characters = Array.from(word);
  const [characterStates, setCharacterStates] = useState<string[]>(() =>
    characters.map(() => "headlineCharInit"),
  );

  useEffect(() => {
    if (!active) {
      setCharacterStates(characters.map(() => "headlineCharInit"));
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCharacterStates(characters.map(() => ""));
      return;
    }

    const framesPerSecond = 20;
    const cycleLength = 0.5;
    const totalFrames = framesPerSecond * (1 + characters.length * 0.01);
    const denominator = totalFrames - totalFrames * cycleLength;
    const divisor = Math.max(characters.length - 1, 1);
    let frame = 0;
    let intervalId: number | undefined;

    const update = () => {
      const head = frame / denominator;

      setCharacterStates(
        characters.map((_, characterIndex) => {
          const characterProgress = characterIndex / divisor;
          const threshold = characterProgress * 0.75;
          const steppedProgress =
            Math.round(Math.max(0, Math.min(1, head - threshold)) * 10) / 10;

          if (steppedProgress <= 0) return "headlineCharInit";
          if (steppedProgress >= 1) return "";
          return "headlineCharAccent";
        }),
      );
    };

    const timeoutId = window.setTimeout(() => {
      update();
      intervalId = window.setInterval(() => {
        frame += 1;
        update();

        if (frame >= totalFrames) {
          if (intervalId !== undefined) window.clearInterval(intervalId);
          setCharacterStates(characters.map(() => ""));
        }
      }, 1000 / framesPerSecond);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [active, characters.length, delay]);

  return (
    <span className={styles.headlineTyperWord}>
      {characters.map((character, index) => (
        <span
          className={`${styles.headlineTyperChar} ${
            characterStates[index]
              ? styles[
                  characterStates[index] as keyof typeof styles
                ]
              : ""
          }`}
          key={`${character}-${index}`}
        >
          {character}
        </span>
      ))}
    </span>
  );
}

function HeadlineBlockReveal({ lines }: { lines: string[] }) {
  let wordIndex = 0;
  const label = lines.join(" ");

  return (
    <h1 aria-label={label}>
      <span aria-hidden="true">
        {lines.map((line) => (
          <span className={styles.headlineRevealLine} key={line}>
            {line.split(" ").map((word) => {
              const delay = 150 + wordIndex * 150;
              wordIndex += 1;

              return (
                <span
                  className={styles.headlineRevealWord}
                  key={`${word}-${wordIndex}`}
                >
                  <TyperWord
                    delay={delay}
                    word={word}
                  />
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </h1>
  );
}

function MaskedLineReveal({ text }: { text: string }) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  const [lineIndices, setLineIndices] = useState<number[]>(() =>
    words.map(() => 0),
  );
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const paragraph = paragraphRef.current;
    if (!paragraph) return;

    let animationFrame = 0;

    const measureLines = () => {
      const wordElements = Array.from(
        paragraph.querySelectorAll<HTMLElement>("[data-reveal-word]"),
      );
      const lineTops: number[] = [];
      const nextLineIndices = wordElements.map((wordElement) => {
        const top = Math.round(wordElement.offsetTop);
        let lineIndex = lineTops.findIndex(
          (lineTop) => Math.abs(lineTop - top) <= 2,
        );

        if (lineIndex === -1) {
          lineTops.push(top);
          lineIndex = lineTops.length - 1;
        }

        return lineIndex;
      });

      setLineIndices(nextLineIndices);
      setReady(true);
    };

    const scheduleMeasure = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(measureLines);
    };

    scheduleMeasure();
    document.fonts?.ready.then(scheduleMeasure);

    const resizeObserver = new ResizeObserver(scheduleMeasure);
    resizeObserver.observe(paragraph);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
    };
  }, [text]);

  return (
    <p
      aria-label={text}
      className={`${styles.heroIntroduction} ${
        ready ? styles.heroIntroductionReady : ""
      }`}
      ref={paragraphRef}
    >
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span className={styles.heroRevealWord} data-reveal-word key={`${word}-${index}`}>
            <span
              className={styles.heroRevealWordInner}
              style={{
                animationDelay: `${2600 + lineIndices[index] * 30}ms`,
              }}
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    </p>
  );
}

export function MonologExperience({
  brandVariant = "physical",
  presentationVariant = "default",
}: {
  brandVariant?: "physical" | "flat";
  presentationVariant?: "default" | "glass";
}) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navOnLight, setNavOnLight] = useState(false);
  const shellRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const brandsRef = useRef<HTMLElement>(null);
  const worksRef = useRef<HTMLElement>(null);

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

  useEffect(() => {
    const shell = shellRef.current;
    const hero = heroRef.current;
    const brands = brandsRef.current;
    const works = worksRef.current;
    if (!shell || !hero || !brands || !works) return;

    const beige = [240, 238, 230];
    const blueGrey = [45, 51, 57];
    const dark = brandVariant === "flat" ? [10, 10, 11] : [25, 27, 30];
    const light = [232, 232, 227];
    let animationFrame = 0;

    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    const mixColor = (from: number[], to: number[], progress: number) =>
      `rgb(${from
        .map((channel, index) =>
          Math.round(channel + (to[index] - channel) * progress),
        )
        .join(", ")})`;

    const updateSurface = () => {
      animationFrame = 0;
      const heroBounds = hero.getBoundingClientRect();
      const brandsBounds = brands.getBoundingClientRect();
      const worksBounds = works.getBoundingClientRect();
      const heroScroll = -heroBounds.top / Math.max(heroBounds.height, 1);
      const heroProgress = clamp((heroScroll - 0.08) / 0.67);
      const brandsProgress = clamp(
        (window.innerHeight - brandsBounds.top) /
          Math.max(window.innerHeight * 0.75, 1),
      );
      const worksProgress = clamp(
        (window.innerHeight - worksBounds.top) /
          Math.max(window.innerHeight * 0.32, 1),
      );

      const glassPresentation = presentationVariant === "glass";
      const surface =
        heroBounds.bottom > 0
          ? glassPresentation
            ? mixColor(dark, dark, 0)
            : mixColor(beige, blueGrey, heroProgress)
          : brandsProgress < 1
            ? mixColor(blueGrey, dark, brandsProgress)
          : worksProgress > 0
            ? mixColor(dark, light, worksProgress)
            : mixColor(dark, dark, 0);

      shell.style.setProperty("--page-surface", surface);
      hero.dataset.navTone = glassPresentation
        ? "dark"
        : heroProgress > 0.55
          ? "dark"
          : "light";
      works.dataset.navTone = worksProgress > 0.55 ? "light" : "dark";
    };

    const requestSurfaceUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateSurface);
    };

    updateSurface();
    window.addEventListener("scroll", requestSurfaceUpdate, { passive: true });
    window.addEventListener("resize", requestSurfaceUpdate);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", requestSurfaceUpdate);
      window.removeEventListener("resize", requestSurfaceUpdate);
    };
  }, [brandVariant, presentationVariant]);

  const closeOverlays = () => {
    setAboutOpen(false);
    setMenuOpen(false);
  };

  const openAbout = () => {
    setAboutOpen(true);
    setMenuOpen(false);
  };

  return (
    <main
      className={`${styles.siteShell} ${
        presentationVariant === "glass" ? styles.glassEdition : ""
      } ${brandVariant === "flat" ? styles.flatEdition : ""}`}
      id="top"
      ref={shellRef}
    >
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
          <a href="#experience" onClick={closeOverlays}>
            Experience
          </a>
          <a href="#short-version" onClick={closeOverlays}>
            Short version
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
              <h2>AI products that augment human expertise.</h2>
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
            The path was broad. The point is not.
          </p>

          <div className={styles.aboutCover} aria-hidden="true">
            <img src="/assets/acnur-cover.jpg" alt="" />
            <span>listen</span>
            <span>frame</span>
            <span>obsess</span>
            <span>build</span>
          </div>

          <p className={styles.aboutCopy}>
            I’m Raúl Yslas, a Product Design Lead with 20+ years across
            research, strategy, creative direction, and hands-on delivery. That
            range is not a menu of services. It is how I see the whole problem,
            find the part that matters, and lead a team toward one clear answer.
            Today I shape AI products that extend what people can do without
            reducing the value of what they know.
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

      <section
        className={styles.heroHome}
        data-nav-tone={presentationVariant === "glass" ? "dark" : "light"}
        ref={heroRef}
      >
        {presentationVariant === "glass" ? null : (
          <HeroBackground variant={HERO_BACKGROUND_VARIANT} />
        )}
        <div className={styles.texture} aria-hidden="true" />

        {presentationVariant === "glass" ? (
          <>
            <HeroGlassLogo3D />
            <i className={styles.heroGlassCaustic} aria-hidden="true" />
          </>
        ) : null}

        <div className={styles.heroClaim}>
          <HeadlineBlockReveal
            lines={[
              "I turn complex problems into products",
              "that extend human capabilities.",
            ]}
          />
          <MaskedLineReveal text="I’m a product design lead, creative thinker, and hands-on builder with 20+ years across research, strategy, design, and execution. I help teams understand what matters, give complex ideas a form people can work with, and stay close enough to the making to reach a real outcome. Today, that often includes helping teams understand what AI genuinely enables." />
        </div>
      </section>

      <section className={styles.approachHome} id="approach" data-nav-tone="dark">
        <div className={styles.approachStatement}>
                  <ScrollHighlightText text="I look beneath the surface for the insights that can move the work forward—whether that means challenging an assumption, working through a constraint, or revealing an opportunity. Then I turn those insights into a clear path towards a product people can use." />
        </div>
      </section>

      <section
        className={styles.brandsHome}
        id="brands"
        ref={brandsRef}
        aria-label="Brands I have worked with"
        data-nav-tone="dark"
      >
        <div className={styles.brandOrbitStage}>
          <div className={styles.brandOrbitCenter} data-monolog-reveal>
            <div className={styles.brandOrbitHeading}>
              <SectionTitleReveal label="Experience, tested at scale." tone="dark" />
            </div>
            <p className={styles.brandsStatement}>
              For more than 20 years, I’ve worked with some of the world’s biggest brands
              on complex creative projects—from conception to solutions that make a
              difference for their business and users.
            </p>
          </div>

          <BrandThreeCarousel variant={brandVariant} />
        </div>
      </section>

      <section
        className={styles.worksHome}
        id="work"
        data-nav-tone="light"
        ref={worksRef}
      >
        <div className={styles.caseList}>
          {workStories.map((story, index) => (
            <article className={styles.caseStory} key={story.name} data-monolog-reveal>
              <div
                className={`${styles.caseLabel} ${
                  index === 0 ? "" : styles.caseLabelEmpty
                }`}
                aria-hidden={index !== 0}
              >
                <SectionTitleReveal label="Latest cases" />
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
        className={styles.strengthsHome}
        aria-labelledby="strengths-title"
        data-nav-tone="light"
      >
        <div className={styles.strengthsHeader} data-monolog-reveal>
          <SectionTitleReveal label="What I bring" />
          <h2 id="strengths-title">
            A broad practice, focused on moving difficult work forward.
          </h2>
        </div>
        <div className={styles.strengthsGrid}>
          {heroStats.map((stat) => (
            <article key={stat.value} data-monolog-reveal>
              <strong>{stat.value}</strong>
              <p>{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.experienceHome}
        id="experience"
        aria-label="Previous experiences"
        data-nav-tone="dark"
      >
        <header className={styles.timelineHeader} data-monolog-reveal>
          <SectionTitleReveal label="Previous experiences" tone="dark" />
          <h2>One career. Several disciplines. Twenty-six years of making.</h2>
          <p>Scroll from the work I lead today to the experiences it was built on.</p>
        </header>

        <CareerTimelineInstrument projectTracks={brandVariant === "flat"} />
      </section>

      <section
        className={styles.faqHome}
        id="short-version"
        aria-label="Frequently asked questions"
        data-nav-tone="light"
      >
        <div className={styles.faqHeader} data-monolog-reveal>
          <SectionTitleReveal label="FAQ" />
          <h2>The short version.</h2>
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
          <SectionTitleReveal
            label="Senior roles + selected freelance engagements"
            tone="dark"
          />
          <h2>
            <span>Bring me</span>
            <span>the product</span>
            <span>where judgment</span>
            <span>matters</span>
          </h2>
          <a href="mailto:hola@raulyslas.com">Tell me what you&apos;re building ↗</a>
        </div>
      </section>

      <footer className={styles.footer}>
        <div>
          <strong>Raúl Yslas</strong>
          <span>Product Design Lead / Intelligent products</span>
        </div>
        <nav aria-label="Version links">
          <a href="https://www.linkedin.com/in/raulyslas">LinkedIn</a>
          <a href="/">Current homepage</a>
          <a href={brandVariant === "flat" ? "/monolog" : "/monolog-v1"}>
            {brandVariant === "flat"
              ? "Physical Monolog version"
              : "Previous Monolog version"}
          </a>
        </nav>
      </footer>

      <div className={styles.globalGrain} aria-hidden="true" />
    </main>
  );
}

export default function MonologVersion() {
  return <MonologExperience />;
}
