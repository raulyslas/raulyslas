"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./monolog.module.css";

const menuItems = [
  { number: "01", label: "About", href: "#about", modal: true },
  { number: "02", label: "Approach", href: "#approach" },
  { number: "03", label: "Work", href: "#work" },
  { number: "04", label: "Services", href: "#services" },
  { number: "05", label: "Method", href: "#process" },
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
    detail: "Product design leadership / intelligent product strategy / working prototypes",
  },
];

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

function BrandThreeCarousel() {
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

      const scene = new THREE.Scene();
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
      stage.prepend(renderer.domElement);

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

      const carousel = new THREE.Group();
      carousel.rotation.x = -0.32;
      carousel.rotation.y = 0.04;
      scene.add(carousel);

      const coinGeometry = new THREE.CylinderGeometry(0.49, 0.49, 0.082, 96, 2);
      coinGeometry.rotateX(Math.PI / 2);
      const coinMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x11120f,
        metalness: 0.62,
        roughness: 0.3,
        clearcoat: 0.46,
        clearcoatRoughness: 0.2,
        envMapIntensity: 0.72,
      });
      const coins: Array<{
        root: import("three").Group;
        mesh: import("three").Mesh;
        spinFrom: number;
        spinTo: number;
        spinStarted: number;
        spinning: boolean;
      }> = [];
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(10, 10);
      const targetPointer = new THREE.Vector2();
      let hoveredIndex = -1;

      const makeLogoTexture = (brand: BrandMark) =>
        new Promise<import("three").CanvasTexture>((resolve) => {
          const canvas = document.createElement("canvas");
          canvas.width = 512;
          canvas.height = 512;
          const context = canvas.getContext("2d");
          const image = new Image();
          image.decoding = "async";
          image.onload = () => {
            if (context) {
              const sourceCanvas = document.createElement("canvas");
              sourceCanvas.width = 512;
              sourceCanvas.height = 512;
              const sourceContext = sourceCanvas.getContext("2d");
              const imageRatio = image.naturalWidth / Math.max(image.naturalHeight, 1);
              const fittedWidth = imageRatio >= 1 ? 512 : 512 * imageRatio;
              const fittedHeight = imageRatio >= 1 ? 512 / imageRatio : 512;
              sourceContext?.drawImage(
                image,
                (512 - fittedWidth) / 2,
                (512 - fittedHeight) / 2,
                fittedWidth,
                fittedHeight,
              );
              const pixels = sourceContext?.getImageData(0, 0, 512, 512).data;
              let minX = 512;
              let minY = 512;
              let maxX = 0;
              let maxY = 0;
              if (pixels) {
                for (let y = 0; y < 512; y += 2) {
                  for (let x = 0; x < 512; x += 2) {
                    if (pixels[(y * 512 + x) * 4 + 3] < 18) continue;
                    minX = Math.min(minX, x);
                    minY = Math.min(minY, y);
                    maxX = Math.max(maxX, x);
                    maxY = Math.max(maxY, y);
                  }
                }
              }
              const sourceWidth = Math.max(1, maxX - minX);
              const sourceHeight = Math.max(1, maxY - minY);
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
              context.filter = "grayscale(1) brightness(1.55)";
              context.globalAlpha = 0.82;
              context.drawImage(
                sourceCanvas,
                minX,
                minY,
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
            resolve(texture);
          };
          image.onerror = () => resolve(new THREE.CanvasTexture(canvas));
          image.src = brand.src;
        });

      await Promise.all(
        brandMarks.map(async (brand, index) => {
          const angle = (index / brandMarks.length) * Math.PI * 2;
          const root = new THREE.Group();
          root.position.set(Math.cos(angle) * 5.15, Math.sin(angle) * 3.55, 0);
          root.userData.orbitAngle = angle;

          const mesh = new THREE.Mesh(coinGeometry, coinMaterial);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          root.add(mesh);

          const texture = await makeLogoTexture(brand);
          const logoMaterial = new THREE.MeshPhysicalMaterial({
            map: texture,
            transparent: true,
            roughness: 0.31,
            metalness: 0.42,
            clearcoat: 0.2,
            depthWrite: false,
            envMapIntensity: 0.7,
          });
          const logoGeometry = new THREE.PlaneGeometry(0.76, 0.76);
          const frontLogo = new THREE.Mesh(logoGeometry, logoMaterial);
          frontLogo.position.z = 0.047;
          root.add(frontLogo);

          const backLogo = new THREE.Mesh(logoGeometry, logoMaterial);
          backLogo.position.z = -0.047;
          backLogo.rotation.y = Math.PI;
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
          };
        }),
      );

      if (disposed) return;

      const resize = () => {
        if (!renderer) return;
        const width = stage.clientWidth;
        const height = stage.clientHeight;
        const mobile = width < 760;
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.fov = mobile ? 45 : 31;
        camera.position.z = mobile ? 15 : 11.2;
        camera.updateProjectionMatrix();
        carousel.scale.setScalar(mobile ? 0.8 : 1);
        coins.forEach((coin) => {
          const angle = coin.root.userData.orbitAngle as number;
          coin.root.position.set(
            Math.cos(angle) * (mobile ? 3 : 5.15),
            Math.sin(angle) * (mobile ? 5 : 3.55),
            0,
          );
        });
      };

      const onPointerMove = (event: PointerEvent) => {
        const bounds = stage.getBoundingClientRect();
        pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
        pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
        targetPointer.set(pointer.x, pointer.y);
      };

      const onPointerLeave = () => {
        pointer.set(10, 10);
        targetPointer.set(0, 0);
        hoveredIndex = -1;
        stage.style.cursor = "";
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(stage);
      stage.addEventListener("pointermove", onPointerMove);
      stage.addEventListener("pointerleave", onPointerLeave);
      cleanups.push(
        () => resizeObserver.disconnect(),
        () => stage.removeEventListener("pointermove", onPointerMove),
        () => stage.removeEventListener("pointerleave", onPointerLeave),
      );
      resize();

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const clock = new THREE.Clock();
      const start = performance.now();

      const render = (now: number) => {
        const elapsed = clock.getElapsedTime();
        if (!reducedMotion) carousel.rotation.z = -elapsed * 0.11;

        carousel.rotation.x += (-0.32 + targetPointer.y * 0.06 - carousel.rotation.x) * 0.045;
        carousel.rotation.y += (0.04 + targetPointer.x * 0.06 - carousel.rotation.y) * 0.045;
        carousel.position.x += (targetPointer.x * 0.11 - carousel.position.x) * 0.045;
        carousel.position.y += (targetPointer.y * 0.08 - carousel.position.y) * 0.045;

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
            coin.spinFrom = coin.root.rotation.y;
            coin.spinTo = coin.spinFrom + Math.PI * 2;
            coin.spinStarted = now;
            coin.spinning = true;
          }
        }

        coins.forEach((coin) => {
          if (!coin.spinning) return;
          const progress = Math.min(1, (now - coin.spinStarted) / 1150);
          const eased = 1 - Math.pow(1 - progress, 3);
          coin.root.rotation.y =
            coin.spinFrom + (coin.spinTo - coin.spinFrom) * eased;
          if (progress === 1) coin.spinning = false;
        });

        renderer?.render(scene, camera);
        if (!disposed) frame = window.requestAnimationFrame(render);
      };

      frame = window.requestAnimationFrame(render);

      cleanups.push(() => {
        window.cancelAnimationFrame(frame);
        coinGeometry.dispose();
        coinMaterial.dispose();
        environmentMap.dispose();
        environment.dispose();
        pmrem.dispose();
        coins.forEach((coin) => {
          coin.root.traverse((object) => {
            if (!(object instanceof THREE.Mesh)) return;
            if (object.geometry !== coinGeometry) object.geometry.dispose();
            const materials = Array.isArray(object.material)
              ? object.material
              : [object.material];
            materials.forEach((material) => {
              if (material !== coinMaterial) {
                const mapped = material as import("three").MeshStandardMaterial;
                mapped.map?.dispose();
                material.dispose();
              }
            });
          });
        });
        renderer?.dispose();
        renderer?.domElement.remove();
      });
    };

    void buildScene();
    return () => {
      disposed = true;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div
      className={styles.brandOrbitField}
      ref={stageRef}
      aria-label="Brand carousel"
      data-carousel-geometry="physical-3d"
    >
      <span className={styles.srOnly}>
        {brandMarks.map((brand) => brand.name).join(", ")}
      </span>
    </div>
  );
}

const problemRows = [
  {
    label: "Beyond generation",
    text: "The value is not only what AI can create. It is what the product can understand about the work, the person, and the moment.",
  },
  {
    label: "Context",
    text: "Use what the system knows to make the experience more relevant, more precise, and less dependent on instructions.",
  },
  {
    label: "Native experience",
    text: "Design the interaction around the task and the intelligence—not around the first patterns the industry happened to inherit.",
  },
];

const services = [
  {
    number: "01",
    title: "Find the context",
    body: "Define what the product can understand, which signals matter, and how that awareness can improve the work.",
  },
  {
    number: "02",
    title: "Break the pattern",
    body: "Move beyond the default chatbot and shape an interaction native to the product, the task, and the people using it.",
  },
  {
    number: "03",
    title: "Elevate the experience",
    body: "Turn an ambitious capability into a product experience with the same clarity, confidence, and quality as the idea behind it.",
  },
];

const process = [
  {
    number: "01",
    title: "Map the context",
    body: "Understand the work, the user’s expertise, the available signals, and what the system can genuinely know.",
  },
  {
    number: "02",
    title: "Define the relationship",
    body: "Decide what the system should handle, reveal, and explain—and where human judgment stays decisive.",
  },
  {
    number: "03",
    title: "Design the native experience",
    body: "Prototype the real behavior early and find the interaction this specific product deserves.",
  },
];

const methodologyStatement =
  "The model is only one material. The product is how context, behavior, interface, data, and human judgment work together. I make those relationships tangible early, so experts can react to the real experience and teams can build from something more useful than a prompt-box assumption.";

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

function ScrollHighlightText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const paragraph = paragraphRef.current;
    if (!paragraph) return;

    const characters = Array.from(
      paragraph.querySelectorAll<HTMLElement>("[data-scroll-char]"),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frame = 0;

    const update = () => {
      frame = 0;

      if (reducedMotion.matches) {
        characters.forEach((character) =>
          character.style.setProperty("--scroll-character-opacity", "1"),
        );
        return;
      }

      const bounds = paragraph.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const revealStart = viewportHeight * 0.92;
      const revealEnd = viewportHeight * 0.02;
      const progress = Math.min(
        1,
        Math.max(0, (revealStart - bounds.top) / (revealStart - revealEnd)),
      );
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
        const localProgress = Math.min(
          1,
          Math.max(0, (progress - characterStart) / 0.18),
        );
        const opacity = 0.2 + localProgress * 0.8;
        character.style.setProperty(
          "--scroll-character-opacity",
          opacity.toFixed(3),
        );
      });
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <p
      ref={paragraphRef}
      className={className}
      aria-label={text}
      data-scroll-highlight
    >
      <span aria-hidden="true">
        {text.split(" ").map((word, wordIndex, words) => (
          <span key={`${word}-${wordIndex}`}>
            <span className={styles.scrollHighlightWord}>
              {Array.from(word).map((character, characterIndex) => (
                <span
                  className={styles.scrollHighlightCharacter}
                  data-scroll-char
                  key={`${character}-${characterIndex}`}
                >
                  {character}
                </span>
              ))}
            </span>
            {wordIndex < words.length - 1 ? " " : null}
          </span>
        ))}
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
            Method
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

      <section className={styles.heroHome} data-nav-tone="light">
        <HeroBackground variant={HERO_BACKGROUND_VARIANT} />
        <div className={styles.texture} aria-hidden="true" />

        <div className={styles.heroClaim}>
          <HeadlineBlockReveal
            lines={[
              "I turn complex problems into products",
              "that extend human capabilities.",
            ]}
          />
          <MaskedLineReveal text="I’m a Product Design Lead, creative thinker, and hands-on builder with 20+ years across research, strategy, design, and execution. I help teams understand what matters, give complex ideas a form people can work with, and stay close enough to the making to reach a real outcome. Today, that often includes helping teams understand what AI genuinely enables." />
        </div>
      </section>

      <section className={styles.approachHome} id="approach" data-nav-tone="dark">
        <div className={styles.approachStatement}>
          <ScrollHighlightText text="I look beneath the surface for the insight that can move the work forward—whether that means challenging an assumption, working through a constraint, or revealing an opportunity. Then I turn that insight into a clear path towards a product people can use." />
        </div>
      </section>

      <section
        className={styles.brandsHome}
        id="brands"
        aria-label="Brands I have worked with"
        data-nav-tone="dark"
      >
        <div className={styles.brandOrbitStage}>
          <div className={styles.brandOrbitCenter} data-monolog-reveal>
            <div className={styles.brandOrbitHeading}>
              <SectionTitleReveal label="Brands I’ve worked with" tone="dark" />
            </div>
            <p className={styles.brandsStatement}>
              For more than 20 years, I’ve worked with some of the world’s biggest brands
              on complex creative projects—from conception to solutions that make a
              difference.
            </p>
          </div>

          <BrandThreeCarousel />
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
            <SectionTitleReveal label="Previous experiences" tone="dark" />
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
            Research taught me to find the real problem. Creative direction
            taught me to make an idea clear. Building a consultancy taught me
            to connect user value with business reality. Music taught me
            discipline, audience, and the importance of finishing the work.
          </p>
        </aside>

        <div className={styles.experienceWord} aria-hidden="true">
          PREVIOUS
        </div>
      </section>

      <section className={styles.problemHome} id="about" data-nav-tone="dark">
        <div className={styles.problemLead} data-monolog-reveal>
          <SectionTitleReveal label="Where I add value" tone="dark" />
          <h2>AI is not a chatbot. Stop designing it like one.</h2>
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
              <span>by making</span>
            </h2>
            <p>
              When the behavior is new, slides are not enough. I use prototypes
              to turn assumptions into something experts can challenge, teams
              can build, and leaders can stand behind.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.servicesHome} id="services" data-nav-tone="dark">
        <div className={styles.sectionHeader} data-monolog-reveal>
          <SectionTitleReveal label="Services" tone="dark" />
          <h2>A powerful idea deserves more than a prompt box.</h2>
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
          <SectionTitleReveal label="Method" />
          <h2>Start with what the system knows—and what the person knows.</h2>
        </div>

        <div className={styles.methodologyLead} data-monolog-reveal>
          <span>Design the relationship</span>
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
          <a href="/monolog-v1">Previous Monolog version</a>
        </nav>
      </footer>
    </main>
  );
}
