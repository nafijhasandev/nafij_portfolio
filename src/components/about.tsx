import Image from "next/image";
import { Trophy } from "lucide-react";
import { processSteps, profile } from "@/content/portfolio";
import { Network } from "./network";
import { Reveal } from "./effects";
import { Workflow } from "./workflow";
import { WorkflowDialog } from "./workflow-dialog";
import "./about.css";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <Network variant="about" />
      <Reveal className="wrap about-grid">
        <div className="bio">
          <span className="kicker">About me</span>
          <h2 id="about-heading">Hi, I’m <span className="spectrum">{profile.name}.</span></h2>
          <div className="achievement">
            <Trophy size={20} aria-hidden="true" />
            {profile.achievement}
          </div>
          {profile.about.map((text) => <p key={text}>{text}</p>)}
        </div>
        <Image className="about-portrait" src={profile.portrait} alt={profile.name}
          width={1086} height={1448} unoptimized />
        <div className="process">
          <div className="flex items-center justify-between gap-4">
            <h3>How I Work</h3>
            <WorkflowDialog><Workflow /></WorkflowDialog>
          </div>
          <ol>
            {processSteps.map(({ title, body }) => (
              <li key={title}><p><strong>{title}.</strong> {body}</p></li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
