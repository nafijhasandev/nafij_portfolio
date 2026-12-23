import "./network.css";

// Each cluster keeps its aspect ratio as the content reflows.
const mesh = [
  {
    points: [[4, 52], [69, 96], [141, 42], [196, 28], [165, 118], [240, 164], [277, 81], [343, 95], [82, 213]],
    lines: "M4 52 69 96 141 42 196 28 277 81 343 95 M69 96 82 213 165 118 141 42 277 81 240 164 165 118 196 28 M69 96 165 118 277 81",
    highlight: "M69 96 141 42 196 28 M165 118 240 164 277 81",
  },
  {
    points: [[6, 176], [85, 151], [142, 59], [156, 137], [219, 83], [239, 20], [273, 124], [193, 207], [310, 188], [353, 73]],
    lines: "M6 176 85 151 142 59 239 20 273 124 310 188 193 207 85 151 156 137 142 59 219 83 239 20 M156 137 219 83 273 124 193 207 156 137 273 124 353 73 M219 83 193 207",
    highlight: "M85 151 156 137 219 83 273 124 M142 59 239 20 M193 207 310 188",
  },
  {
    points: [[8, 79], [76, 127], [131, 98], [186, 153], [203, 71], [261, 108], [286, 199], [351, 146]],
    lines: "M8 79 76 127 131 98 203 71 261 108 351 146 286 199 186 153 76 127 M131 98 186 153 203 71 286 199 261 108 186 153",
    highlight: "M76 127 131 98 M203 71 261 108 186 153",
  },
];

export function Network({ variant }: { variant: "about" | "contact" }) {
  const clusters = variant === "about" ? [0, 1, 2, 1, 0, 2, 1] : [1, 2, 0, 1];
  return (
    <div className={"network " + variant + "-network"} aria-hidden="true">
      {clusters.map((pattern, i) => {
        const { points, lines, highlight } = mesh[pattern];
        return (
          <svg key={i} viewBox="0 0 360 220" fill="none" stroke="currentColor">
            <path d={lines} opacity=".22" />
            <path d={highlight} opacity=".38" />
            {points.map(([x, y], j) => (
              <circle key={j} cx={x} cy={y} r={j % 3 === 1 ? 2.6 : 1.7}
                fill="currentColor" strokeWidth="5" strokeOpacity=".09" />
            ))}
          </svg>
        );
      })}
    </div>
  );
}
