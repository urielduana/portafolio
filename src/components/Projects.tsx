import SettleHeading from "./SettleHeading";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="work" className="wrap projects">
      <SettleHeading className="h2">Projects</SettleHeading>
      <div className="project-list">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.url}
            className="row"
            target="_blank"
            rel="noreferrer"
          >
            <h3>{project.name}</h3>
            <span className="row-body">
              <span className="row-text">{project.text}</span>
              <span className="row-tools">{project.tools}</span>
            </span>
            <span className="go">GitHub ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
