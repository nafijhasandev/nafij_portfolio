import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { projects, type Project } from "@/content/portfolio";
import { Preview } from "@/components/preview";
import { Chips } from "@/components/skills";
import { webLink } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import "./detail.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function getProject(slug: string) {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  return pageMetadata(getProject((await params).slug));
}

function ProjectLinks({ project }: { project: Project }) {
  const source = webLink(project.source);
  const demo = webLink(project.demo);
  if (!source && !demo) return null;
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      {source && <a href={source} className="btn"><Code2 size={18} aria-hidden="true" />Source code</a>}
      {demo && <a href={demo} className="btn primary">Live demo<ArrowUpRight size={18} aria-hidden="true" /></a>}
    </div>
  );
}

function Topic({ title, text }: { title: string; text: string }) {
  return <section className="topic"><h2>{title}</h2><p>{text}</p></section>;
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="wrap detail">
      <Link className="back" href="/#projects"><ArrowLeft size={18} aria-hidden="true" />Back to projects</Link>
      <header className="detail-hero">
        <div>
          <span className="kicker">{project.sample ? "Sample project" : "Project"}</span>
          <h1>{project.title}</h1>
          <p>{project.problem}</p>
          <Chips items={project.stack} />
          <ProjectLinks project={project} />
        </div>
        <Preview kind={project.preview} />
      </header>
      {project.sample && <p className="notice">This sample outlines a proposed design. Implementation and testing are planned exercises.</p>}
      <Topic title="Overview" text={project.overview} />
      <Topic title="Intended users" text={project.users} />
      <Topic title={project.sample ? "Proposed contribution" : "My contribution"} text={project.contribution} />
      <section className="architecture">
        <h2>Architecture</h2>
        <ol aria-label="Architecture flow">
          {project.architecture.map((node, index) => (
            <li key={node}>
              {index > 0 && <ArrowRight size={21} aria-hidden="true" />}
              <span>{node}</span>
            </li>
          ))}
        </ol>
      </section>
      <Topic title="Engineering decisions" text={project.decisions} />
      <Topic title="AI’s role" text={project.ai} />
      <Topic title="Challenges" text={project.challenge} />
      <Topic title="Testing approach" text={project.testing} />
      <Topic title={project.sample ? "Learning goals" : "Lessons learned"} text={project.lessons} />
      {projects.length > 1 && (
        <Link href={"/projects/" + next.slug} className="next-project">
          <span>Next project</span> {next.title} <ArrowRight aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
