import { profile, socials } from '../portfolio.config'

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-content">
        <span className="eyebrow">Hi, I&rsquo;m {profile.name.split(' ')[0]}</span>
        <h1 className="hero-title">{profile.role}</h1>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            View my work
          </a>
          <a className="btn btn-ghost" href="#contact">
            Get in touch
          </a>
        </div>
        <ul className="hero-socials" aria-label="Social links">
          {socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="hero-avatar" aria-hidden="true">
        <img src={profile.avatar} alt="" />
      </div>
    </section>
  )
}
