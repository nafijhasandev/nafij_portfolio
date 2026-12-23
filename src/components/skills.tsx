import type { CSSProperties } from "react";
import { Blocks, BrainCircuit, CodeXml, Database, Network, PanelsTopLeft } from "lucide-react";
import { skillOrbits, skills } from "@/content/portfolio";
import { Reveal } from "./effects";
import "./skills.css";

const groupIcons = [CodeXml, Network, PanelsTopLeft, BrainCircuit, Database, Blocks];

export function Chips({ items }: { items: string[] }) {
  return <ul className="chips flex flex-wrap gap-2">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function SkillOrbits() {
  return (
    <div className="skill-orbits" aria-hidden="true">
      <div className="orbit-center"><CodeXml /></div>
      {skillOrbits.map((labels, ring) => (
        <div className="tech-ring" key={ring}>
          {labels.map((label, i) => (
            <span key={label} style={{ "--angle": (360 * i / labels.length - 70 + ring * 40) + "deg" } as CSSProperties}>
              {label}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <svg className="skill-shapes" aria-hidden="true" fill="none" stroke="currentColor">
        <defs>
          <pattern id="skill-geometry" width="510" height="340" patternUnits="userSpaceOnUse">
            <circle cx="42" cy="75" r="6" />
            <circle cx="410" cy="214" r="9" />
            <path d="M166 24l9 6-6 9-9-6Z M321 103l14-4-4 16Z M38 268l16 6-6 16-16-6Z
                     M243 247l7 10-12 2Z M471 52l6 9-9 6-6-9Z M353 316l9-12 6 14Z" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#skill-geometry)" stroke="none" />
      </svg>
      <Reveal className="wrap skills-layout">
        <div>
          <span className="kicker">Skills</span>
          <h2 id="skills-heading">Tools &amp; technologies</h2>
          <SkillOrbits />
        </div>
        <div className="skill-list">
          {skills.map(({ title, items }, i) => {
            const Icon = groupIcons[i] || Blocks;
            return (
              <div key={title}>
                <h3 className="flex items-center gap-3"><Icon aria-hidden="true" size={21} />{title}</h3>
                <Chips items={items} />
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
