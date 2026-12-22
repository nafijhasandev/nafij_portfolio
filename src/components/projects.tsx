import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/portfolio";
import { Preview } from "./preview";
import { Reveal } from "./effects";
import { Chips } from "./skills";
import "./projects.css";

export function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="wrap">
        <Reveal>
          <span className="kicker">Portfolio</span>
          <h2 id="projects-heading">Featured projects</h2>
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.09}>
              <article className="project-card">
                <Preview kind={project.preview} />
                <div className="project-copy">
                  {project.sample && <span className="sample">Sample project</span>}
                  <h3>{project.title}</h3>
                  <p>{project.problem}</p>
                  <p><strong>{project.sample ? "Proposed contribution" : "My contribution"}</strong> {project.contribution}</p>
                  <Chips items={project.stack} />
                  <Link className="read-more" href={"/projects/" + project.slug}
                    aria-label={"View project details for " + project.title}>
                    View project details <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
