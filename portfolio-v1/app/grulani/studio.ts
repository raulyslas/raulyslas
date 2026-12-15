import {
  BufferGeometryLoader,
  CanvasTexture,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Texture,
  TextureLoader,
  WebGLRenderer,
} from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { cut, carvedFace, glassShape, labelShape, sealShape, stopperShape } from "./bottleGeometry";
import { carvedOak } from "./oak";
import { blownGlass } from "./glass";
import { observeLiquid } from "./scrollLiquid";
import { Slosh } from "./slosh";
import { inkScale } from "./Grana";
import { printWrap } from "./printWrap";

function paperLabel(art: Texture, fiber: Texture) {
  return new ShaderMaterial({
    uniforms: { printMap: { value: art }, fiber: { value: fiber }, sun: { value: 0 } },
    vertexShader: `
      varying vec2 tex;
      varying vec3 N, V;
      void main(){
        tex=uv;
        N=mat3(modelMatrix)*normal;
        V=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: `
      varying vec2 tex;
      varying vec3 N, V;
      uniform sampler2D printMap, fiber;
      uniform float sun;
      void main(){
        // Registration is in millimetres, relative to the bottom left foil
        // centre. Clip the printer's bleed to the finished keyline.
        vec2 corner=min(tex,vec2(${cut.width.toFixed(1)},${cut.height.toFixed(1)})-tex);
        float arch=length(tex-vec2(${cut.spine.toFixed(1)},${cut.archY}))-${cut.archRadius.toFixed(1)};
        float edge=min(corner.x,min(tex.y,max(corner.y,-arch)));
        float aa=clamp(.65*max(fwidth(tex.x),fwidth(tex.y)),.025,.6);
        float disk=length(corner)-${cut.radius};
        float pin=1.-smoothstep(-aa,aa,disk);
        float rule=1.-smoothstep(.085-aa,.085+aa,abs(edge));
        float frontHeight=${cut.height.toFixed(1)};
        float paperY=tex.y<frontHeight ? 90.*tex.y/frontHeight : tex.y+90.-frontHeight;
        vec3 ink=texture2D(printMap,(vec2(tex.x,paperY)+5.)/vec2(161.,107.)).rgb;
        // Map only red ink, before paper and foil shading.
        float chroma=ink.r-ink.g;
        float red=clamp(16.*(.32*chroma+ink.g-ink.b)-.16,0.,1.)
                 *clamp(16.*(.4*chroma+ink.b-ink.g)-.24,0.,1.);
        float neutral=(ink.g+ink.b)*.5;
        ink=mix(ink,clamp(neutral+(ink.r-neutral)*vec3(${inkScale().join(",")}),0.,1.),red);
        if (min(corner.x,corner.y)<0. && abs(tex.x-${cut.spine.toFixed(1)})>${cut.archRadius.toFixed(1)}) ink=vec3(1.);
        ink=mix(vec3(1.),ink,smoothstep(-aa,aa,edge));
        ink=mix(ink,vec3(.86,.67,.19),max(pin,rule));
        vec3 stock=texture2D(fiber,tex/160.+vec2(.03,.16)).rgb;
        float grain=stock.g-.74;
        vec2 relief=vec2(dFdx(grain),dFdy(grain));
        vec3 normal=normalize(N+vec3(relief*.38,0.));
        vec3 R=reflect(-normalize(V),normal);
        float diffuse=.79+.23*dot(normal,normalize(vec3(-.62,.35,1.)));
        vec3 paper=ink*vec3(.959,.916,.876)*diffuse + grain*.112 + vec3(.105*relief.x-.07*relief.y);
        float gold=smoothstep(.23,.38,ink.g-ink.b)*smoothstep(.58,.8,ink.r);
        float shine=smoothstep(.38,.95,dot(R,normalize(vec3(-.72,.35,1.))));
        float streak=smoothstep(.88,.995,dot(R,normalize(vec3(.8,-.25,1.))));
        vec3 foil=mix(vec3(.40,.219,.12),vec3(.829,.544,.331),.28+.68*shine);
        float glint=1.-smoothstep(0.,19.,abs(tex.x+.44*tex.y-67.+sun*134.));
        foil+=grain*.32+vec3(.34,.32,.2)*streak+vec3(.37,.37,.22)*glint;
        // Copper on the side catches a darker return from the studio.
        float spine=1.-smoothstep(8.7,9.,abs(tex.x-${cut.spine.toFixed(1)}));
        foil*=1.-.39*spine*smoothstep(82.,84.,tex.y);
        vec3 finish=mix(paper,foil,gold);
        finish*=.82+.18*smoothstep(-1.45,-1.13,max(edge,-disk));
        gl_FragColor=vec4(finish,1.);
      }
    `,
  });
}

function neckSeal(
  logo: Texture<HTMLImageElement>,
  type: Texture<HTMLImageElement>,
  fiber: Texture<HTMLImageElement>,
) {
  const paper = document.createElement("canvas");
  paper.width = 160;
  paper.height = 700;
  const g = paper.getContext("2d")!;
  g.drawImage(logo.image, 18, 42, 124, 105);
  g.save();
  g.translate(80, 650);
  g.rotate(-Math.PI / 2);
  g.drawImage(type.image, 0, -45, 430, 90);
  g.restore();
  g.globalCompositeOperation = "source-in";
  g.fillStyle = "#945225";
  g.fillRect(0, 0, 160, 700);
  g.globalCompositeOperation = "destination-over";
  g.fillStyle = "#f2eade";
  g.fillRect(0, 0, 160, 700);
  g.globalCompositeOperation = "multiply";
  g.globalAlpha = 0.38;
  g.drawImage(fiber.image, 0, 0, 700, 700);
  const seal = new CanvasTexture(paper);
  seal.colorSpace = SRGBColorSpace;
  return seal;
}

function shadow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const fade = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [t, opacity] of [
    [0, 0.77],
    [0.27, 0.56],
    [0.46, 0.24],
    [0.69, 0.062],
    [1, 0],
  ]) {
    fade.addColorStop(t, `rgba(46,27,13,${opacity})`);
  }
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 256, 256);
  return new CanvasTexture(canvas);
}

export async function createStudio(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) throw new Error("WebGL 2 unavailable");
  const loader = new TextureLoader().setPath("/assets/grulani/");
  const maps = new Map<string, Texture<HTMLImageElement>>();
  async function load(name: string) {
    const cached = maps.get(name);
    if (cached) return cached;
    const texture = await loader.loadAsync(name);
    if (signal.aborted) {
      texture.dispose();
      throw new DOMException("Viewer closed", "AbortError");
    }
    texture.anisotropy = 4;
    maps.set(name, texture);
    return texture;
  }
  const [oak, art, paper, emblem, type, pedestal, logo, lighting] = await Promise.all([
    load("oak.webp"),
    load("wrap-1.webp"),
    load("paper.webp"),
    load("mark.svg"),
    load("type.svg"),
    new BufferGeometryLoader().loadAsync("/assets/grulani/pedestal.json"),
    new SVGLoader().loadAsync("/assets/grulani/mark.svg"),
    gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 3840 ? load("fuego/studio.webp").catch(() => null) : null,
  ]);
  if (signal.aborted) return;
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(25, 1, 1, 1500);
  const model = new Group();
  const vessel = new Group();
  scene.add(model);
  model.add(vessel);
  const wood = carvedOak(oak, emblem);
  const slosh = new Slosh();
  const glass = blownGlass(paper, oak, slosh.surface, lighting);
  const print = new CanvasTexture(document.createElement("canvas"));
  print.anisotropy = 8;
  printWrap(print, art.image, 0);
  const label = paperLabel(print, paper);
  // Original Rhino pedestal, fitted to the earlier Dimension glass seat.
  pedestal.scale(0.986, 26.8 / 33, 0.986);
  model.add(new Mesh(pedestal, wood));
  vessel.add(
    new Mesh(glassShape(), glass),
    new Mesh(labelShape(), label),
    new Mesh(stopperShape(), wood),
    new Mesh(carvedFace(logo.paths), wood),
  );

  // Agave-paper tamper strip follows the neck and flared crown.
  const band = neckSeal(emblem, type, paper);
  vessel.add(
    new Mesh(
      sealShape(),
      new MeshStandardMaterial({ map: band, roughness: 0.88, bumpMap: paper, bumpScale: 0.055 }),
    ),
  );
  const shade = shadow();
  const contact = new Mesh(
    new PlaneGeometry(167, 112),
    new MeshBasicMaterial({
      map: shade,
      transparent: true,
      depthWrite: false,
    }),
  );
  contact.rotation.x = -Math.PI / 2;
  contact.position.set(4, -0.1, 0);
  model.add(contact);
  const core = contact.clone();
  core.scale.set(0.72, 0.81, 1);
  core.position.set(1, -0.05, 2);
  model.add(core);
  const spill = contact.clone();
  spill.scale.set(2.15, 1.42, 1);
  spill.position.set(36, -0.3, -4);
  spill.material = contact.material.clone();
  spill.material.opacity = 0.35;
  scene.add(spill);
  scene.add(new HemisphereLight(0xfffaf0, 0xbda288, 1.7));
  const key = new DirectionalLight(0xfff6ea, 1.94);
  key.position.set(-5, 8, 6);
  const edge = new DirectionalLight(0xfff8ef, 1.45);
  edge.position.set(3, 3, -4);
  scene.add(key, edge);

  // Only draw on interaction, resize and while the base motion is settling.
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const front = -Math.PI / 4,
    elevation = 0.24;
  let yaw = front,
    pitch = elevation,
    zoom = 1,
    lift = 0,
    target = 0,
    frame = 0,
    previous = 0;
  let nextLabel = 0;
  let focus: "bottle" | "stopper" | "back" = "bottle";
  type Pose = { x: number; y: number; distance: number; pitch: number; yaw: number };
  let tween: { start: number; from: Pose } | undefined;
  let current: Pose | undefined;
  function pose(time: number) {
    const stopper = focus === "stopper",
      back = focus === "back";
    const distance = stopper
      ? Math.max(120, 116 / camera.aspect)
      : back
        ? Math.max(321, 259 / camera.aspect)
        : Math.max(536 + lift * 121, 365 / camera.aspect);
    const goal: Pose = {
      x: back ? -1 : 0,
      y: stopper ? 192 + lift * 52 : back ? 76 + lift * 52 : 98 + lift * 26,
      distance: distance / zoom,
      pitch,
      yaw,
    };
    if (!tween || reduced.matches || time - tween.start >= 560) {
      tween = undefined;
      return goal;
    }
    const { from, start } = tween;
    const t = Math.max(0, (time - start) / 560);
    const ease = t * t * (3 - 2 * t);
    const angle = yaw - from.yaw;
    return {
      x: from.x + (goal.x - from.x) * ease,
      y: from.y + (goal.y - from.y) * ease,
      distance: from.distance + (goal.distance - from.distance) * ease,
      pitch: from.pitch + (pitch - from.pitch) * ease,
      yaw: from.yaw + Math.atan2(Math.sin(angle), Math.cos(angle)) * ease,
    };
  }
  function paint(time: number) {
    frame = 0;
    const delta = Math.min(48, time - previous);
    previous = time;
    lift = reduced.matches ? target : lift + (target - lift) * (1 - Math.exp(-delta / 105));
    if (Math.abs(target - lift) < 0.001) lift = target;
    current = pose(time);
    const moving = slosh.update(time, current.yaw, current.pitch, lift, reduced.matches);
    model.rotation.y = current.yaw;
    // 48 evenly spaced views beginning at the photographic three-quarter angle.
    glass.uniforms.turn.value = (((((current.yaw - front) * 24) / Math.PI) % 48) + 48) % 48;
    glass.uniforms.weight.value = lighting
      ? Math.max(0, 1 - Math.abs(current.pitch - elevation) / 0.27)
      : 0;
    vessel.position.y = lift * 52;
    glass.uniforms.lift.value = lift;
    wood.uniforms.lift.value = lift;
    spill.material.opacity = 0.35 - lift * 0.16;
    const { x, y, distance, pitch: angle } = current;
    camera.position.set(x, y + Math.sin(angle) * distance, Math.cos(angle) * distance);
    camera.lookAt(x, y, 0);
    renderer.render(scene, camera);
    if (target !== lift || tween || moving) invalidate();
  }
  function invalidate() {
    if (!frame && !signal.aborted) frame = requestAnimationFrame(paint);
  }
  function size() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2.5, 2300 / w));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    invalidate();
  }
  const observer = new ResizeObserver(size);
  observer.observe(canvas);
  size();
  function sunlight() {
    const { top, height, bottom } = canvas.getBoundingClientRect();
    if (bottom < 0 || top > innerHeight) return;
    const sun = reduced.matches ? 0 : (innerHeight - height - 2 * top) / (innerHeight + height);
    if (sun !== label.uniforms.sun.value) {
      label.uniforms.sun.value = sun;
      invalidate();
    }
  }
  window.addEventListener("scroll", sunlight, { signal, passive: true });
  reduced.addEventListener("change", sunlight, { signal });
  sunlight();
  const stopScroll = observeLiquid(canvas, 0.85, (mm) => {
    glass.uniforms.surge.value = mm;
    invalidate();
  });
  signal.addEventListener(
    "abort",
    () => {
      stopScroll();
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene.traverse((item) => {
        if (item instanceof Mesh) {
          item.geometry.dispose();
          item.material.dispose();
        }
      });
      maps.forEach((t) => t.dispose());
      print.dispose();
      shade.dispose();
      band.dispose();
      renderer.dispose();
    },
    { once: true },
  );
  return {
    move(dx: number, dy: number) {
      yaw += dx;
      pitch = Math.max(0.035, Math.min(1.23, pitch + dy));
      invalidate();
    },
    view(detail: "bottle" | "stopper" | "back") {
      if (current && !reduced.matches) tween = { start: performance.now(), from: current };
      focus = detail;
      zoom = 1;
      yaw = detail === "back" ? -Math.PI + 0.92 : detail === "stopper" ? -0.48 : front;
      pitch = detail === "stopper" ? 1.02 : detail === "back" ? 0.04 : elevation;
      invalidate();
    },
    reset() {
      slosh.reset(front, elevation, 0);
      tween = undefined;
      focus = "bottle";
      yaw = front;
      pitch = elevation;
      zoom = 1;
      target = 0;
      invalidate();
    },
    raise(on: boolean) {
      if (focus !== "bottle") {
        tween = undefined;
        focus = "bottle";
        pitch = elevation;
        yaw = front;
      }
      target = Number(on);
      zoom = 1;
      invalidate();
    },
    magnify(on: boolean) {
      zoom = on ? 1.52 : 1;
      invalidate();
    },
    async variety(index: number) {
      nextLabel = index;
      const map = await load(`wrap-${index + 1}.webp`);
      if (nextLabel !== index || signal.aborted) return false;
      printWrap(print, map.image, index);
      invalidate();
      return true;
    },
  };
}
