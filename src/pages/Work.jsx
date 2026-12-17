const projects = [
  {
    title: 'Mystery game',
    date: '11/2026',
    description:
      'My mystery game is about finding soccer clients and also soccer shin guards.',
    url: 'https://agustinarroyob.github.io/StoryGameagustin/',
  },
  {
    title: 'Client website (TechPE)',
    date: '10/2026',
    description:
      'Made a website for Mr. Higgins in PE class and also informative about soccer.',
    url: 'https://agustinarroyob.github.io/TechPE/',
  },
  {
    title: 'Fortune teller',
    date: '10/2026',
    description:
      'My game I made for my class and it is super cool and super interesting.',
    url: 'https://agustinarroyob.github.io/MYCAPSTONECS/',
  },
]

function Work() {
  return (
    <section className="content-page">
      <div className="page-heading">
        <h1>My Work</h1>
        <p className="page-intro">
          A few projects I’ve made for class and the web.
        </p>
      </div>
      <div className="card-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-card-heading">
              <h2>{project.title}</h2>
              <time>{project.date}</time>
            </div>
            <p>{project.description}</p>
            <a href={project.url} target="_blank" rel="noreferrer">
              View project <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Work
