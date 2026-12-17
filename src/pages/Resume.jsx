const experiences = [
  {
    organization: 'Reading buddies',
    title: 'Reading mentor',
    skills: 'Bilingual, leadership',
    dates: '05/2025',
  },
  {
    organization: 'Helix',
    title: 'SODH Researcher',
    skills: 'Teamwork, Public Speaking',
    dates: '05/2026',
  },
  {
    organization: 'Healthpath',
    title: 'Ambassador',
    skills: 'Communication, leadership, public speaking',
    dates: '01/2026',
  },
]

function Resume() {
  return (
    <section className="content-page">
      <div className="page-heading">
        <h1>My Resume</h1>
        <p className="page-intro">
          I’m a senior at Oakland Tech. Here are some things I’ve been part of
          and skills I’ve practiced.
        </p>
      </div>
      <div className="experience-list">
        {experiences.map((experience) => (
          <article className="experience-card" key={experience.organization}>
            <div>
              <h2>{experience.organization}</h2>
              <p className="experience-title">{experience.title}</p>
            </div>
            <p className="experience-skills">
              <span>Skills I used: </span>
              {experience.skills}
            </p>
            <time>{experience.dates}</time>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Resume
