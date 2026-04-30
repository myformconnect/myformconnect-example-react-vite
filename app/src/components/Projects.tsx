import { projects } from '../portfolio.config'

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-head">
        <span className="section-kicker">Projects</span>
        <h2>Recent work</h2>
      </div>
      <div className="projects-grid">
        {projects.map((p) => (
          <article className="project-card" key={p.title}>
            <div className="project-image">
              <img src={p.image} alt={`${p.title} preview`} loading="lazy" />
            </div>
            <div className="project-body">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="chips">
                {p.tags.map((t) => (
                  <li key={t} className="chip chip-soft">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="project-links">
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer">
                    Live
                  </a>
                )}
                {p.sourceUrl && (
                  <a href={p.sourceUrl} target="_blank" rel="noreferrer">
                    Source
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
