import {
  CanvasTexture,
  CircleGeometry,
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
        float page=tex.x<.5 ? (tex.x-.046)/.852 : .5+(tex.x-.55)/.812;
        vec2 inside=vec2(page,(tex.y-.05)/.90);
        vec3 ink=texture2D(printMap,inside).rgb;
        if (min(inside.x,inside.y)<0. || max(inside.x,inside.y)>1.) ink=vec3(.953);
        float edge=min(min(tex.x,1.-tex.x)*1.67,min(tex.y,1.-tex.y));
        ink=mix(ink,vec3(.79,.57,.29),1.-smoothstep(.001,.005,abs(edge-.021)));
        if (tex.x>.472 && tex.x<.55) ink=texture2D(printMap,vec2(.182,.692)).rgb;
        float grain=texture2D(fiber,tex).r-.76;
        vec3 normal=normalize(N);
        float diffuse=.83+.19*dot(normal,normalize(vec3(-.6,.6,1.)));
        vec3 paper=ink*vec3(1.,.959,.913)*diffuse + grain*.145;
        float gold=smoothstep(.22,.38,ink.g-ink.b)*smoothstep(.59,.8,ink.r);
        float shine=dot(reflect(-normalize(V),normal),normalize(vec3(-.72,.1,1.)));
        vec3 foil=mix(vec3(.58,.33,.13),vec3(.99,.835,.46),.32+.67*pow(max(0.,shine),7.));
        gl_FragColor=vec4(mix(paper,foil+grain*.39,gold),1.);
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
  g.fillStyle = "#fff6ec";
  g.fillRect(0, 0, 160, 700);
  g.globalCompositeOperation = "multiply";
  g.globalAlpha = 0.22;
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
  oak.colorSpace = SRGBColorSpace;
  const wood = new MeshStandardMaterial({ map: oak, roughness: 0.74, bumpMap: oak, bumpScale: 0.15 });
  const glass = blownGlass();
  const label = paperLabel(art, paper);
  model.add(new Mesh(footShape(), wood), new Mesh(rimShape(), wood));
  vessel.add(new Mesh(glassShape(), glass), new Mesh(labelShape(), label), new Mesh(stopperShape(), wood));

  // The original emblem is pressed into the crown of the stopper.
  const band = neckSeal(emblem, type, paper);
  vessel.add(new Mesh(sealShape(), new MeshStandardMaterial({ map: band, roughness: 0.88 })));
  const stamp = new Mesh(
    new CircleGeometry(11, 64),
    new MeshBasicMaterial({
      color: 0x64371f,
      map: emblem,
      transparent: true,
      opacity: 0.67,
      depthWrite: false,
    }),
  );
  stamp.rotation.x = -Math.PI / 2;
  stamp.position.y = 197.46;
  vessel.add(stamp);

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
  core.scale.set(0.63, 0.77, 1);
  core.position.set(1, -0.05, 6);
  model.add(core);
  const spill = contact.clone();
  spill.scale.set(1.7, 1.15, 1);
  spill.position.set(36, -0.3, -4);
  spill.material = contact.material.clone();
  spill.material.opacity = 0.29;
  scene.add(spill);
  scene.add(new HemisphereLight(0xfffaf0, 0xbda288, 1.7));
  const key = new DirectionalLight(0xfff6ea, 1.94);
  key.position.set(-5, 8, 6);
  const edge = new DirectionalLight(0xfff8ef, 1.45);
  edge.position.set(3, 3, -4);
  scene.add(key, edge);

  // Only draw on interaction, resize and while the base motion is settling.
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const front = -0.21;
  let yaw = front,
    pitch = 0.145,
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2, 2000 / w));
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
      pitch = 0.145;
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
