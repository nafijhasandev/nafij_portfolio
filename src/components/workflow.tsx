import { FlaskConical, Lightbulb, Rocket, Sparkles, UserRoundCheck } from "lucide-react";
import { workflow } from "@/content/portfolio";
import "./workflow.css";

const stages = [
  { Icon: Lightbulb, x: 49, y: 76, w: 102 },
  { Icon: Sparkles, x: 326, y: 25, w: 276 },
  { Icon: UserRoundCheck, x: 452, y: 226, w: 186 },
  { Icon: FlaskConical, x: 397, y: 477, w: 126 },
  { Icon: Rocket, x: 10, y: 385, w: 174 },
];
const face = "M-164 -12 -23 -91 Q0 -104 23 -91 L164 -12 Q186 0 164 12 L23 91 Q0 104 -23 91 L-164 12 Q-186 0 -164 -12Z";
const rim = "M-175 0 Q-175 6 -164 12 L-23 91 Q0 104 23 91 L164 12 Q175 6 175 0 V17 Q175 23 164 29 L23 108 Q0 121 -23 108 L-164 29 Q-175 23 -175 17Z";
const layers = [
  { y: 359, color: "var(--steel)", side: "var(--slate)", depth: "var(--navy)" },
  { y: 287, color: "#b7c3d4", side: "var(--steel)", depth: "var(--midnight)" },
  { y: 215, color: "var(--snow)", side: "var(--steel)", depth: "var(--slate)" },
];
const wiring = [
  "M96 120V163Q96 177 108 184L189 229",
  "M468 69V100Q468 112 456 119L396 153V182",
  "M393 302L467 259Q478 252 491 252H532",
  "M460 498V457Q460 447 450 441L402 415",
  "M111 410H166Q178 410 189 404L231 380",
];

function Plate({ index }: { index: number }) {
  const { color, side, depth, y } = layers[index];
  const top = index === 2;
  return (
    <g transform={`translate(317 ${y})`} color={color}>
      <defs>
        <linearGradient id={"face" + index} x1="0" x2=".28" y1="0" y2="1">
          <stop stopColor={side} stopOpacity=".55" />
          <stop offset=".46" stopColor={depth} stopOpacity=".91" />
          <stop offset="1" stopColor={side} stopOpacity=".52" />
        </linearGradient>
        <linearGradient id={"rim" + index}>
          <stop stopColor={color} /><stop offset=".036" stopColor={side} />
          <stop offset=".23" stopColor={depth} /><stop offset=".45" stopColor={side} />
          <stop offset=".502" stopColor={color} /><stop offset=".56" stopColor={side} />
          <stop offset=".76" stopColor={depth} /><stop offset=".95" stopColor={side} />
          <stop offset="1" stopColor={color} />
        </linearGradient>
      </defs>
      <g className={"float plate-" + index}>
        <path d={rim} fill={side} filter="url(#aura)" />
        <path d={rim} stroke={color} strokeWidth="1.25" fill={`url(#rim${index})`} />
        <path d={face} stroke={side} strokeWidth="3" filter="url(#glow)" fill="none" />
        <path d={face} stroke={color} strokeWidth="2" fill={`url(#face${index})`} />
        <path d={face} fill="url(#mesh)" opacity=".48" />
        <path d={face} stroke={color} strokeWidth="1" opacity=".65" transform="scale(.94)" fill="none" />
        <path d={face} stroke={color} strokeWidth="1.5" strokeDasharray="1 5" opacity=".58" transform="scale(.88)" fill="none" />
        <path d="M-170 7 -23 90 Q0 103 23 90 L170 7" stroke="var(--snow)" strokeOpacity=".55" fill="none" />
        <g fill="var(--snow)">
          {[0,1,2].map((dot) => <circle key={dot} cx={114+dot*9} cy={49-dot*5} r="2.1" />)}
        </g>
        <g transform="translate(-87 64) skewY(29)" fill={color}>
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i*3.4} width="1.3" height="6" opacity=".72" />)}
        </g>
        {top && <>
          <path d={face} transform="scale(.72)" fill="var(--navy)" opacity=".6" stroke={color} strokeWidth=".8" />
          <path d="M-143 0h26M117 0h26M0 -80v13M0 67v13" stroke={color} opacity=".9" />
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path id="code" d="M-36 -21 -68 0 -36 21 M15 -35 -15 35 M36 -21 68 0 36 21" />
            <use href="#code" stroke="var(--steel)" filter="url(#glow)" strokeWidth="15" />
            <use href="#code" stroke="var(--steel)" strokeWidth="10" />
            <use href="#code" stroke="var(--snow)" strokeWidth="7" />
          </g>
        </>}
      </g>
    </g>
  );
}

function Traces() {
  return (
    <g fill="none" strokeWidth="1">
      {[1,-1].map((direction) => (
        <g key={direction} transform={`translate(317 375) scale(${direction} 1)`}>
          {["M135 12l97 55h73", "M136 23l126 72h30", "M105 56l60 34v19l55 31", "M81 67l32 18v36l53 30", "M166 -18l86 50h39", "M158 -46l62 36 66 -38", "M91 -213l60 -34h67l55 -32", "M130 -195l44 -25h56l42 24", "M178 -83l46 -26v-24l82 -47"].map((d, i) => (
            <path key={i} d={d} stroke={i < 6 ? "var(--steel)" : "var(--accent)"} strokeOpacity=".31" strokeDasharray={i % 3 ? "" : "4 5"} />
          ))}
          <path d={face} stroke="var(--steel)" transform="scale(1.16)" opacity=".4" />
          <path d={face} stroke="var(--steel)" transform="scale(1.32)" strokeDasharray="3 7" opacity=".5" />
          {[[232,67],[220,140],[113,121],[252,32],[285,-48],[218,-247],[174,-220],[224,-133]].map(([x,y]) => (
            <circle key={x} cx={x} cy={y} r="3" stroke={y < -60 ? "var(--accent)" : "var(--steel)"} opacity=".8" />
          ))}
        </g>
      ))}
      {wiring.map((d,i) => (
        <g key={d} stroke={i <= 2 ? "var(--accent)" : "var(--steel)"}>
          <path d={d} strokeOpacity=".68" strokeWidth="1.5" />
          <path d={d} className="signal" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

export function Workflow() {
  return (
    <figure className="workflow" aria-label="Engineering workflow illustration">
      <ol className="sr-only">{workflow.map((stage) => <li key={stage}>{stage}</li>)}</ol>
      <svg viewBox="0 0 640 560" aria-hidden="true" className="w-full overflow-visible">
        <defs>
          <pattern id="mesh" width="36" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 0 36 20 M36 0 0 20" fill="none" stroke="var(--steel)" strokeOpacity=".38" strokeWidth=".8" />
          </pattern>
          <filter id="glow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <filter id="aura" x="-60%" y="-110%" width="220%" height="320%">
            <feGaussianBlur stdDeviation="19" />
          </filter>
        </defs>
        <Traces />
        <ellipse cx="317" cy="398" rx="124" ry="51" fill="var(--slate)" opacity=".45" filter="url(#aura)" />
        {layers.map(({ y, color }, i) => (
          <g key={y}>
            <Plate index={i} />
            {i < 2 && <g stroke={color} opacity=".8">
              {[-155,-103,-53,0,53,103,155].map((x) => {
                const base = y + 93 - Math.abs(x) * .55;
                return <path key={x} d={`M${317+x} ${base}v-75`} strokeDasharray="2 5" strokeWidth=".9" />;
              })}
            </g>}
          </g>
        ))}
        <g className="sparkles">
          {[[99,183],[468,91],[510,287],[124,410],[460,460],[174,127],[551,171],[284,62],[201,339],[320,497],[50,270],[401,375],[564,416],[261,263]].map(([x,y], i) => (
            <g key={x} transform={`translate(${x} ${y})`} fill={y > 300 ? "var(--steel)" : "var(--accent)"}>
              <circle r="6" filter="url(#glow)" /><circle r={i % 2 ? 2.4 : 3} />
            </g>
          ))}
        </g>
        {stages.map(({Icon, x, y, w}, index) => (
          <g key={x} className={"stage stage-" + index} transform={`translate(${x} ${y})`}>
            <rect width={w} height="50" rx="12" className="stage-box" />
            <Icon x="15" y="13" width="24" height="24" strokeWidth="1.8" />
            <text x="49" y="31">{workflow[index]}</text>
          </g>
        ))}
      </svg>
      <figcaption>Workflow illustration</figcaption>
    </figure>
  );
}
