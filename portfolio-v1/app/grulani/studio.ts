import {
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
import { footShape, glassShape, labelShape, rimShape, sealShape, stopperShape } from "./bottleGeometry";
import { carvedOak } from "./oak";
import { blownGlass } from "./glass";

function paperLabel(art: Texture, fiber: Texture) {
  return new ShaderMaterial({
    uniforms: { printMap: { value: art }, fiber: { value: fiber } },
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
      void main(){
        // Map each half of the source separately. The side band needs its own
        // area on the roll so it never paints over the maker's notes.
        float page=tex.x<.5 ? (tex.x-.051)/.84 : .5+(tex.x-.55)/.812;
        vec2 inside=vec2(page,(tex.y-.05)/.90);
        vec3 ink=texture2D(printMap,inside).rgb;
        if (min(inside.x,inside.y)<0. || max(inside.x,inside.y)>1.) ink=vec3(.953);
        // Fine foil rule, registration dots and a fibrous uncoated stock.
        float edge=min(min(tex.x,1.-tex.x)*1.67,min(tex.y,1.-tex.y));
        if (tex.x>.471 && tex.x<.55) ink=texture2D(printMap,vec2(.182,.692)).rgb;
        float rule=1.-smoothstep(.001,.005,abs(edge-.021));
        float dotDist=length(vec2(1.67*tex.x-.021,min(tex.y,1.-tex.y)-.021));
        float pin=1.-smoothstep(.019,.024,dotDist);
        ink=mix(ink,vec3(.9,.68,.22),max(pin,rule));
        vec3 stock=texture2D(fiber,vec2(tex.x,tex.y*.62+.14)).rgb;
        float grain=stock.g-.74;
        vec2 relief=vec2(dFdx(grain),dFdy(grain));
        vec3 normal=normalize(N+vec3(relief*.38,0.));
        vec3 R=reflect(-normalize(V),normal);
        float diffuse=.79+.23*dot(normal,normalize(vec3(-.62,.35,1.)));
        vec3 paper=ink*vec3(.99,.961,.937)*diffuse + grain*.25 + vec3(.105*relief.x-.07*relief.y);
        float gold=smoothstep(.23,.38,ink.g-ink.b)*smoothstep(.58,.8,ink.r);
        float shine=smoothstep(.38,.95,dot(R,normalize(vec3(-.72,.35,1.))));
        float streak=smoothstep(.88,.995,dot(R,normalize(vec3(.8,-.25,1.))));
        vec3 foil=mix(vec3(.48,.255,.11),vec3(.926,.709,.413),.25+.75*shine);
        foil+=grain*.43+vec3(.34,.32,.2)*streak;
        vec3 finish=mix(paper,foil,gold);
        finish*=.82+.18*smoothstep(0.,.006,edge);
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
  const [oak, art, paper, emblem, type] = await Promise.all([
    load("oak.webp"),
    load("label-1.webp"),
    load("paper.webp"),
    load("mark.svg"),
    load("type.svg"),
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
  const glass = blownGlass(paper, oak);
  const label = paperLabel(art, paper);
  model.add(new Mesh(footShape(), wood), new Mesh(rimShape(), wood));
  vessel.add(new Mesh(glassShape(), glass), new Mesh(labelShape(), label), new Mesh(stopperShape(), wood));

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
  const front = -0.18;
  let yaw = front,
    pitch = 0.115,
    zoom = 1,
    lift = 0,
    target = 0,
    frame = 0,
    previous = 0;
  let nextLabel = 0;
  function paint(time: number) {
    frame = 0;
    const delta = Math.min(48, time - previous);
    previous = time;
    lift = reduced.matches ? target : lift + (target - lift) * (1 - Math.exp(-delta / 105));
    if (Math.abs(target - lift) < 0.001) lift = target;
    model.rotation.y = yaw;
    vessel.position.y = lift * 52;
    glass.uniforms.lift.value = lift;
    wood.uniforms.lift.value = lift;
    spill.material.opacity = 0.35 - lift * 0.16;
    const center = 98 + lift * 26;
    const distance = Math.max(536 + lift * 121, 365 / camera.aspect) / zoom;
    camera.position.set(0, center + Math.sin(pitch) * distance, Math.cos(pitch) * distance);
    camera.lookAt(0, center, 0);
    renderer.render(scene, camera);
    if (target !== lift) invalidate();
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
  signal.addEventListener(
    "abort",
    () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene.traverse((item) => {
        if (item instanceof Mesh) {
          item.geometry.dispose();
          item.material.dispose();
        }
      });
      maps.forEach((t) => t.dispose());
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
    reset() {
      yaw = front;
      pitch = 0.115;
      zoom = 1;
      target = 0;
      invalidate();
    },
    raise(on: boolean) {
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
      const map = await load(`label-${index + 1}.webp`);
      if (nextLabel !== index || signal.aborted) return false;
      label.uniforms.printMap.value = map;
      invalidate();
      return true;
    },
  };
}
