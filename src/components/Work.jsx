import { featured, categories } from "../data/projects";
import CrmShowcase from "./CrmShowcase";
import Icon from "./Icon";
import "./Work.css";

function Browser({ project }) {
  const host = new URL(project.live).host;
  return (
    <a
      className="browser"
      href={project.live}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.title} live site`}
    >
      <span className="browser-bar">
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">{host}</span>
      </span>
      <span className="browser-view">
        <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
      </span>
    </a>
  );
}

function CaseStudy({ project, index }) {
  return (
    <article className="case" style={{ "--tone": project.tone, "--i": index }}>
      <div className="case-body">
        <p className="case-meta">
          <strong>{categories[project.category]}</strong>
          <span>{project.client}</span>
        </p>
        <h3>{project.title}</h3>
        <p className="case-summary">{project.summary}</p>
        <ul className="case-built">
          {project.built.map((b) => (
            <li key={b}>
              <Icon name="check" size={16} />
              {b}
            </li>
          ))}
        </ul>
        <p className="case-note">
          {project.stack.join(", ")}
          {project.note && `. ${project.note}.`}
        </p>
        <div className="case-links">
          <a href={project.live} target="_blank" rel="noreferrer" className="case-link primary">
            Open live site
            <Icon name="external" size={16} />
          </a>
          {project.code && (
            <a href={project.code} target="_blank" rel="noreferrer" className="case-link">
              <Icon name="github" size={16} />
              Code
            </a>
          )}
        </div>
      </div>
      <Browser project={project} />
    </article>
  );
}

/**
 * `limit` caps how many case studies show, for the
 * home page. Left out, every project renders and the CRM walkthrough
 * comes with it: that is the dedicated work page.
 */
export default function Work({ limit, heading = "h2" }) {
  const H = heading;
  const full = typeof limit !== "number";
  const shown = full ? featured : featured.slice(0, limit);
  const notShown = featured.length - shown.length;

  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="section-head">
          <H>Selected work</H>
          <p>
            Live sites you can click through right now, and the code behind them. Nothing
            here is a mock-up.
          </p>
        </div>

        <div className="case-stack">
          {shown.map((p, i) => (
            <CaseStudy key={p.id} project={p} index={i} />
          ))}
        </div>
        {full && <CrmShowcase />}

        {notShown > 0 && (
          <p className="work-more">
            <a href="/work/" className="btn btn-ghost">
              See all the work
              <Icon name="arrow" size={16} />
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
