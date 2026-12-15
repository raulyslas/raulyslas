export const GRANA = "#A6193E";

// The same ink was digitised differently in the print proofs, photographs
// and two films. Calibrate to the solid red in each source, in display RGB.
const sources = {
  label: [237, 36, 38],
  jabali: [250, 62, 54],
  web: [224, 55, 48],
  grana: [166, 52, 48],
  emblem: [194, 73, 66],
  alphabet: [221, 104, 81],
};

export function granaStyle(source: string) {
  if (Object.hasOwn(sources, source)) return { filter: "url(#grulani-" + source + ")" };
}

// Keep the neutral component so highlights, black lettering and paper
// texture survive. The print shader uses the same coefficients before light.
export function inkScale([r, g, b] = sources.label) {
  const neutral = (g + b) / 2;
  return [1, 3, 5].map((i) => (parseInt(GRANA.slice(i, i + 2), 16) - neutral) / (r - neutral));
}

export function GranaFilters() {
  return (
    <svg aria-hidden="true" focusable="false" width={0} height={0} style={{ position: "absolute" }}>
      <defs>
        {Object.entries(sources).map(([name, rgb]) => {
          const rows = inkScale(rgb).map((k) => [k, (1 - k) / 2, (1 - k) / 2, 0, 0].join(" "));
          // Two soft limits around red exclude Lumbre's fuchsia on one
          // side and ochre, wood and gold leaf on the other.
          return (
            <filter
              key={name}
              id={"grulani-" + name}
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feColorMatrix
                in="SourceGraphic"
                values={rows.join(" ") + " 5.12 10.88 -16 0 -0.16"}
                result="ink"
              />
              <feColorMatrix
                in="SourceGraphic"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  6.4 -22.4 16 0 -0.24"
                result="mask"
              />
              <feComposite in="ink" in2="mask" operator="in" result="red" />
              <feComposite in="red" in2="SourceGraphic" operator="atop" />
            </filter>
          );
        })}
      </defs>
    </svg>
  );
}
