"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { clients } from "@/lib/clients";

const projects = [
  ["aanchthefire.com", "Restaurant"],
  ["amcinfotech.com", "Retail"],
  ["kusumcommunications.com", "Media"],
].flatMap(([domain, label]) => {
  const project = clients.find(client => client.domain === domain);
  return project?.image ? [{ ...project, image: project.image, label }] : [];
});

export default function ProjectPreview() {
  const [index, select] = useState(0);
  const current = projects[index];
  if (!current) return <Link href="/portfolio">View our portfolio →</Link>;
  return (
    <div className="project" id="work">
      <div className="picker" role="group" aria-label="Preview a client website">
        {projects.map((project, i) => (
          <button key={project.domain} aria-pressed={index === i} onClick={() => select(i)}>
            {project.label}
          </button>
        ))}
      </div>
      <a className="screen" href={current.url} target="_blank" rel="noopener noreferrer">
        <Image key={current.domain} src={current.image} alt={current.name + " homepage"} fill priority sizes="(max-width: 900px) 95vw, 580px" />
      </a>
      <div className="caption">
        <a aria-live="polite" href={current.url} target="_blank" rel="noopener noreferrer">{current.name} ↗</a>
        <Link href="/portfolio">All projects →</Link>
      </div>
    </div>
  );
}
