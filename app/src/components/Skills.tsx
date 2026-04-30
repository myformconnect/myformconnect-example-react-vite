import { skills } from '../portfolio.config'

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-head">
        <span className="section-kicker">Skills</span>
        <h2>Tools I work with</h2>
      </div>
      <div className="skills-grid">
        {skills.map((group) => (
          <div className="skill-group" key={group.category}>
            <h3>{group.category}</h3>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
