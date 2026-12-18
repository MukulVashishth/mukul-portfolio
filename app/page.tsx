import { jobs, projects, skills } from './content';
import { siteOrigin } from './deployment';
import { Contact, Hero, SiteHeader } from './portfolio-intro';
import { RevealEffects } from './reveal-effects';
import { description, emailLink, jobTitle, linkedInUrl, siteName } from './site';

function ItemList({ className, items, label }: {
  className: 'chips' | 'tick';
  items: string[];
  label?: string;
}) {
  return (
    <ul className={className} aria-label={label}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function SectionHeading({ id, number, title }: { id: string; number: string; title: string }) {
  return (
    <div className="sec-head reveal">
      <p className="mono" aria-hidden="true">{number}</p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-h">
      <div className="wrap">
        <SectionHeading id="exp-h" number="01" title="Experience" />
        {jobs.map((job) => (
          <div className="job reveal" key={job.company}>
            <div>
              <h3>{job.company}</h3>
              <p className="role">{job.role}<br />{job.period}</p>
            </div>
            <div>
              <ItemList className="tick" items={job.highlights} />
              <ItemList className="chips" items={job.technologies} label="Technologies" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const cardDelays = [undefined, '.08s', '.16s'];

function Projects() {
  return (
    <section id="projects" aria-labelledby="proj-h">
      <div className="wrap">
        <SectionHeading id="proj-h" number="02" title="Projects" />
        <div className="grid">
          {projects.map((project, index) => (
            <article className="card reveal" data-reveal-delay={cardDelays[index % cardDelays.length]} key={project.name}>
              <p className="tag">{project.category}</p>
              <h3>{project.name}</h3>
              <p className="sum">{project.summary}</p>
              <ItemList className="tick" items={project.highlights} />
              {project.link && (
                <a className="link" href={project.link.href} target="_blank" rel="noopener">
                  {project.link.label} <span aria-hidden="true">↗</span>
                </a>
              )}
              <ItemList className="chips" items={project.technologies} label="Tech stack" />
            </article>
          ))}
          <article className="card cta reveal" data-reveal-delay=".16s">
            <p className="tag">Want more detail?</p>
            <h3>Let&apos;s talk through any of these.</h3>
            <p className="sum">Architecture, trade-offs and what I&apos;d do differently — happy to go deeper on a call.</p>
            <a className="link" href={emailLink}>Get in touch <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <SectionHeading id="skills-h" number="03" title="Skills" />
        <div className="skills reveal">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <h3>{group}</h3>
              <ItemList className="chips" items={items} />
            </div>
          ))}
        </div>
        <div className="edu reveal">
          <div><strong>B.Tech, Computer Science and Engineering</strong></div>
          <span>Noida Institute of Engineering and Technology · 2017 – 2021</span>
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const canonical = siteOrigin?.href;
  const profile = canonical && {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: canonical,
    description,
    mainEntity: {
      '@type': 'Person',
      '@id': `${canonical}#mukul-vashishth`,
      name: siteName,
      jobTitle,
      url: canonical,
      sameAs: [linkedInUrl],
    },
  };

  return (
    <>
      {profile && <script type="application/ld+json">{JSON.stringify(profile).replace(/</g, '\\u003c')}</script>}
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer><div className="wrap">© 2026 {siteName}</div></footer>
      <RevealEffects />
    </>
  );
}
