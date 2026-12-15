import type { CanvasTexture } from "three";
import { cut } from "./bottleGeometry";

// The photographed production run differs from the January print proof.
// Keep its original copper, calligraphy and rear panel. Set the shorter
// band and lot fields separately, at 14 pixels per millimetre.
export function printWrap(texture: CanvasTexture, sheet: HTMLImageElement, index: number) {
  const page = texture.image as HTMLCanvasElement;
  page.width = 2254;
  page.height = 1498;
  const g = page.getContext("2d")!;
  const band = Math.round((cut.spine + 5) * 14);
  const half = cut.archRadius * 14;
  const left = band - half,
    right = band + half;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, page.width, page.height);
  g.imageSmoothingQuality = "high";
  g.drawImage(sheet, 70, 168, 1050, 1260, 70, 168, left - 70, 1260);
  // Preserve the reverse in full, with its handwritten origin and method.
  g.drawImage(sheet, 1400, 168, 784, 1260, right, 168, 2184 - right, 1260);
  g.drawImage(sheet, 1120, 0, 280, 298, left, 0, 2 * half, 298);
  g.drawImage(sheet, 1138, 348, 6, 6, left, 295, 2 * half, 1136);
  // The short inscription runs up the side. The source also carries
  // a longer preamble and a second line which are absent from this run.
  const start = [337, 320, 329, 295, 347, 337, 317][index];
  const end = index === 3 ? 770 : 724;
  if (index === 2) jabaliHand(g, band);
  else g.drawImage(sheet, 1224, start, 61, end - start, band - 45, 290, 90, 558);
  g.textAlign = "center";
  g.textBaseline = "middle";
  const stamp = index === 1 ? "#574233" : "#fff7ec";
  for (const [i, name] of ["LOTE #", "BOTELLA #", "COSECHA"].entries()) {
    const y = 1034 + i * 136;
    g.font = "bold 27px Helvetica, Arial, sans-serif";
    g.fillStyle = stamp;
    g.fillText(name, band, y);
    g.fillStyle = "#322013";
    g.fillText("—", band, y + 54);
  }
  if (index === 2) {
    // Jabalí photograph, 700 ml. Reuse the printed mark, triangle,
    // master's signature, denomination and strength from the same sheet.
    g.fillStyle = "#fff";
    g.fillRect(70, 168, left - 70, 1260);
    const center = (left + 70) / 2;
    g.drawImage(sheet, 223, 203, 897, 565, center - 258, 213, left - center + 258, 527);
    g.fillStyle = "#c09930";
    g.font = "23px Helvetica, Arial, sans-serif";
    g.fillText("®", center + 11, 300);
    g.drawImage(sheet, 242, 861, 605, 57, center - 320, 763, 640, 67);
    g.drawImage(sheet, 332, 919, 422, 69, center - 210, 931, 420, 77);
    g.drawImage(sheet, 202, 1179, 685, 105, center - 348, 1232, 696, 109);
    g.fillStyle = "#134883";
    for (const [title, size, y] of [
      ["100% MAGUEY", 55, 884],
      ["A. CONVALLIS", 56, 1056],
      ["JOVEN", 36, 1142],
      ["HECHO EN MÉXICO", 37, 1215],
    ] as const) {
      g.font = "bold " + size + "px Helvetica, Arial, sans-serif";
      g.fillText(title, center, y);
    }
    g.font = "bold 33px Helvetica, Arial, sans-serif";
    g.fillText("DENOMINACIÓN DE ORIGEN PROTEGIDA", center, 1364, 497);
  }
  texture.needsUpdate = true;
}

// The white inscription on the photographed Jabalí is “100% Maguey
// Jabalí”. Trace that small line at label resolution, including the
// descenders, in place of the earlier sheet's “Agave” inscription.
function jabaliHand(g: CanvasRenderingContext2D, band: number) {
  g.save();
  g.translate(band - 49, 884);
  g.rotate(-Math.PI / 2);
  g.scale(0.606, 0.551);
  g.strokeStyle = "#fff6ec";
  g.lineWidth = 9;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.stroke(
    new Path2D(`
    M45 56 Q46 69 60 81
    M91 67 C78 50 71 70 84 78 C96 87 107 72 91 67
    M126 71 C113 58 100 76 114 82 C132 87 144 77 126 71
    M151 65 C160 53 176 60 172 69 Q159 73 151 65 M196 43 Q191 71 201 104 M215 75 L222 84
    M320 92 C300 84 312 51 325 54 Q335 54 342 77 Q346 43 357 65
    C367 75 364 98 389 91 C404 85 384 77 381 91 Q385 105 400 87 Q402 99 419 98
    Q434 98 443 86 C455 77 440 101 432 97 Q444 88 455 93 C477 103 450 112 483 134
    C492 135 467 109 466 100 L480 89 Q479 109 496 96 Q503 80 508 96
    C513 107 527 112 536 95 Q533 85 526 91 C521 101 540 113 553 106
    Q562 105 565 91 Q570 106 585 93 C594 90 590 120 607 139 Q600 119 594 109
    M710 103 C682 107 651 65 665 54 C683 50 706 105 724 148 L709 108
    M753 102 C742 86 728 97 742 111 Q749 117 754 95 C760 109 772 96 788 90
    Q781 39 786 53 Q787 102 800 106 C816 123 811 88 825 98
    M863 101 C850 86 837 99 848 105 Q860 110 859 97 Q866 109 878 107
    M887 68 C888 114 902 128 927 106 Q932 96 942 109 Q950 118 961 113 M934 84 L936 82
  `),
  );
  g.restore();
}
