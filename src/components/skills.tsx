import { Blocks, BrainCircuit, Database, PanelsTopLeft, Server } from "lucide-react";
import { skills } from "@/content/portfolio";
import { Reveal } from "./effects";
import "./skills.css";

const groupIcons = [PanelsTopLeft, Server, Database, BrainCircuit, Blocks];

export function Chips({ items }: { items: string[] }) {
  return <ul className="chips flex flex-wrap gap-2">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <Reveal className="wrap skills-layout">
        <div>
          <span className="kicker">Skills</span>
          <h2 id="skills-heading">Tools &amp; technologies</h2>
          {skills.sample && <p className="mt-5 max-w-sm"><strong>Sample skills.</strong> These examples are placeholders until I share my verified toolkit.</p>}
        </div>
        <div className="skill-list">
          {skills.groups.map(({ title, items }, i) => {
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
