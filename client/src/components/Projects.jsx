import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="work">
      <h2>Selected work</h2>
      <div className="work">
        {projects.map((p) => (
          <article className="proj" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="stack">
              {p.stack}
              <br />
              <a href={p.url}>View on GitHub</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
