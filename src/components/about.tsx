import Image from "next/image";
import { sitePath } from "@/lib/site-path";
import { Portrait } from "./portrait";
import { profile } from "@/content/portfolio";
import { AboutTitles, ProcessTicker } from "./about-motion";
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
          <AboutTitles />
          {profile.about.map((text) => <p key={text}>{text}</p>)}
        </div>
        <Portrait>
          <Image className="about-portrait" src={sitePath(profile.portrait)} alt={profile.name}
            width={1086} height={1448} unoptimized />
        </Portrait>
        <ProcessTicker>
          <WorkflowDialog><Workflow /></WorkflowDialog>
        </ProcessTicker>
      </Reveal>
    </section>
  );
}
