import { skills } from '../data.js'

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <dl className="skills">
        {skills.map(([label, items]) => (
          <div key={label} style={{ display: 'contents' }}>
            <dt>{label}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
