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
  const store = webLink(project.playStore);
  if (!source && !store) return null;
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      {source && <a href={source} className="btn"><Code2 size={18} aria-hidden="true" />GitHub source</a>}
      {store && <a href={store} className="btn primary">Google Play <ArrowUpRight size={18} aria-hidden="true" /></a>}
    </div>
  );
}

function Topic({ title, text }: { title: string; text: string }) {
  return <section className="topic"><h2>{title}</h2><p>{text}</p></section>;
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  const { study } = project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="wrap detail">
      <Link className="back" href="/#projects"><ArrowLeft size={18} aria-hidden="true" />Back to projects</Link>
      <header className="detail-hero">
        <div>
          <span className="kicker">{project.category}</span>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <Chips items={project.stack} />
          <ProjectLinks project={project} />
        </div>
        <Preview kind={project.preview} />
      </header>
      <Topic title="My contribution" text={project.contribution} />
      {study && (
        <>
          <Topic title="Intended users" text={study.users} />
          <section className="architecture">
            <h2>How it works</h2>
            <ol aria-label="Architecture flow">
              {study.architecture.map((node, index) => (
                <li key={node}>
                  {index > 0 && <ArrowRight size={21} aria-hidden="true" />}
                  <span>{node}</span>
                </li>
              ))}
            </ol>
          </section>
          <Topic title="Engineering decisions" text={study.decisions} />
          {study.ai && <Topic title="AI’s role" text={study.ai} />}
          <Topic title="Design challenge" text={study.challenge} />
          <Topic title="How to test it" text={study.testing} />
          <Topic title="Key takeaway" text={study.lesson} />
        </>
      )}
      {projects.length > 1 && (
        <Link href={"/projects/" + next.slug} className="next-project">
          <span>Next project</span> {next.title} <ArrowRight aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
