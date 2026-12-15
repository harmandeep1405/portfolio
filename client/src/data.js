export const profile = {
  name: 'Harmandeep Singh',
  email: 'harmandeep.singh.dev@gmail.com',
  github: 'https://github.com/harmandeep1405',
  linkedin: 'https://www.linkedin.com/in/harmandeep-singh-25227b2a8/',
}

export const projects = [
  {
    title: 'Comply Check',
    description:
      'A KYC/AML compliance API that runs three independent checks (ID format, duplicate detection, watchlist matching) and logs every decision for audit. New rules plug in without touching existing ones.',
    stack: 'Java, Spring Boot, JPA, PostgreSQL',
    url: 'https://github.com/harmandeep1405/complycheck',
  },
  {
    title: 'Nexus',
    description:
      'A real-time project management API with 25+ endpoints and three permission tiers. Optimistic locking prevents lost edits, and async notifications keep writes fast. Runs in Docker with GitHub Actions CI.',
    stack: 'Java, Spring Boot, PostgreSQL, WebSocket',
    url: 'https://github.com/harmandeep1405/nexus',
  },
]

export const skills = [
  ['Languages', 'Java, SQL, JavaScript, Python, HTML5, CSS'],
  ['Frameworks', 'Spring Boot, Spring Data JPA, Spring Security, JUnit, Mockito, React, Node.js'],
  ['Databases', 'PostgreSQL, MySQL'],
  ['Tools', 'Git, Maven, Gradle, Postman, Swagger, SonarQube'],
  ['Cloud and DevOps', 'Docker, AWS, CI/CD, Kafka, GitHub Actions, Jenkins'],
]
