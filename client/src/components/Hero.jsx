export default function Hero() {
  return (
    <div className="hero">
      <div className="dim" aria-hidden="true"><span>Software engineer</span><i></i></div>
      <h1>Harmandeep<br />Singh</h1>
      <p className="lede">
        I build backend systems in <b>Java and Spring Boot</b>, with the rules, roles and audit trails designed in from the start.
      </p>
      <div className="block" role="group" aria-label="Quick facts">
        <div><small>Role</small>Software engineer</div>
        <div><small>Focus</small>Java backend and REST APIs</div>
        <div><small>Education</small>BCS, Humber Polytechnic</div>
        <div><small>Certified</small>AWS Cloud Practitioner</div>
        <div className="open"><small>Status</small>Open to junior software engineer roles</div>
      </div>
    </div>
  )
}
