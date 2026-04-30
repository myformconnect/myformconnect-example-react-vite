import { profile } from '../portfolio.config'

export function About() {
  return (
    <section id="about" className="section">
      <div className="section-head">
        <span className="section-kicker">About</span>
        <h2>A bit about me</h2>
      </div>
      <div className="about-grid">
        <div className="about-text">
          {profile.bio.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          <dl className="about-meta">
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt>Resume</dt>
              <dd>
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  Download
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
