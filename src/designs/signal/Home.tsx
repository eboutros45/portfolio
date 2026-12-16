import './setup'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { ProjectVisual } from '../../components/ProjectVisual'
import { SectionLink } from '../../components/SectionLink'
import { about, education, experience, skills } from '../../content/profile'
import { explorations, projects, statusLabel } from '../../content/projects'
import { getContactLinks, site } from '../../content/site'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'

const progression: Record<string, { label: string; href: string }> = {
  idlab: { label: 'Continued in Backroom', href: '/projects/backroom' },
  backroom: { label: 'Evolved from IDLab', href: '/projects/idlab' },
}

const contents = [
  { id: 'work', label: 'Selected work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

const pad = (n: number) => String(n).padStart(2, '0')

/** Section opener: a gold numeral and kicker on the left, the title on the right. */
function Opener({ num, kicker, children, aside }: { num: string; kicker: string; children: React.ReactNode; aside?: string }) {
  return (
    <header className="ed-opener">
      <div className="ed-opener__mark">
        <span className="ed-numeral">{num}</span>
        <span className="ed-kicker">{kicker}</span>
      </div>
      <div>
        <h2 className="ed-title">{children}</h2>
        {aside && <p className="ed-aside">{aside}</p>}
      </div>
    </header>
  )
}

export default function SignalHome() {
  useDocumentMeta('/')
  const contacts = getContactLinks().filter((link) => link.href)
  const email = contacts.find((link) => link.key === 'email')
  const others = contacts.filter((link) => link.key !== 'email')

  return (
    <main id="main" className="ed">
      {/* ------------------------------------------------------------ hero */}
      <section id="intro" className="ed-hero">
        <div className="ed-wrap">
          <div className="ed-masthead">
            <span>Portfolio — {new Date().getFullYear()}</span>
            <span>Computer Engineering · LAU</span>
            <span>{site.location}</span>
          </div>

          <h1 className="ed-hero__title">
            I turn ideas into <em>working products.</em>
          </h1>

          <div className="ed-hero__foot">
            <p className="ed-hero__lede">
              I’m a Computer Engineering student at the Lebanese American University, focused on building practical
              software, designing thoughtful solutions, and shipping real applications.
            </p>
            <nav className="ed-contents" aria-label="On this page">
              <span className="ed-kicker">Contents</span>
              <ol>
                {contents.map((item, i) => (
                  <li key={item.id}>
                    <SectionLink to={item.id}>
                      <span>{pad(i + 1)}</span>
                      {item.label}
                      <ArrowRight aria-hidden />
                    </SectionLink>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ work */}
      <section id="work" className="ed-section">
        <div className="ed-wrap">
          <Opener
            num="01"
            kicker="Selected work"
            aside="Software projects where engineering decisions begin with the people, workflows and constraints involved."
          >
            Products shaped by <em>real problems.</em>
          </Opener>

          <ol className="ed-ledger">
            {projects.map((project, i) => (
              <li key={project.slug} className="ed-entry">
                <Link to={`/projects/${project.slug}`} className="ed-entry__link">
                  <span className="sr-only">View {project.name}</span>
                </Link>
                <span className="ed-entry__num">{pad(i + 1)}</span>
                <div className="ed-entry__body">
                  <p className="ed-meta">
                    <i className={`ed-dot ed-dot--${project.status}`} />
                    {statusLabel[project.status]}
                    <span aria-hidden>·</span>
                    {project.category}
                  </p>
                  <h3>{project.name}</h3>
                  <p className="ed-entry__summary">{project.summary}</p>
                  <ul className="ed-tags">
                    {project.disciplines.slice(0, 3).map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  {progression[project.slug] && (
                    <Link className="ed-relation" to={progression[project.slug].href}>
                      {progression[project.slug].label} <ArrowRight aria-hidden />
                    </Link>
                  )}
                </div>
                <div className="ed-entry__plate" aria-hidden>
                  <ProjectVisual visual={project.visual} active />
                </div>
                <span className="ed-entry__go" aria-hidden>
                  <ArrowUpRight />
                </span>
              </li>
            ))}
          </ol>

          <div className="ed-sub">
            <span className="ed-kicker">Case studies — in development</span>
            <div className="ed-sub__grid">
              {explorations.map((item, i) => (
                <article key={item.name} className="ed-study">
                  <span className="ed-study__num">{String.fromCharCode(65 + i)}</span>
                  <div>
                    <h3>
                      {item.name}
                      {item.subtitle && <em> — {item.subtitle}</em>}
                    </h3>
                    <p>{item.description}</p>
                    <p className="ed-meta">
                      <i className="ed-dot ed-dot--concept" />
                      {statusLabel[item.status]}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ about */}
      <section id="about" className="ed-section ed-section--raised">
        <div className="ed-wrap">
          <Opener num="02" kicker="About">
            Engineering with a <em>product mindset.</em>
          </Opener>
          <div className="ed-about">
            <blockquote className="ed-pull">{about.lead}</blockquote>
            <div className="ed-about__body">
              {about.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ experience */}
      <section id="experience" className="ed-section">
        <div className="ed-wrap">
          <Opener
            num="03"
            kicker="Experience & skills"
            aside="Technical study, hands-on software development, and first-hand experience with operational workflows."
          >
            A practical <em>foundation.</em>
          </Opener>

          <div className="ed-cv">
            <div>
              <span className="ed-kicker">Education</span>
              <article className="ed-cv__row">
                <span>{education.period}</span>
                <div>
                  <h3>{education.degree}</h3>
                  <p>
                    {education.institution} · {education.campus}
                  </p>
                </div>
              </article>

              <span className="ed-kicker ed-kicker--spaced">Experience</span>
              {experience.map((item) => (
                <article className="ed-cv__row" key={item.role}>
                  <span>{item.period}</span>
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.organization}</p>
                    <ul>
                      {item.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div>
              <span className="ed-kicker">Technical toolkit</span>
              <dl className="ed-skills">
                {skills.map((group) => (
                  <div key={group.title}>
                    <dt>{group.title}</dt>
                    <dd>{group.items.join(' · ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ contact */}
      <section id="contact" className="ed-contact">
        <div className="ed-wrap">
          <span className="ed-kicker">04 — Contact</span>
          <h2 className="ed-contact__title">
            Let’s build something <em>useful.</em>
          </h2>
          <p className="ed-contact__lede">
            I’m open to internships, thoughtful collaborations, and software projects grounded in real needs.
          </p>
          <div className="ed-contact__links">
            {email && (
              <a href={email.href!} className="ed-contact__primary">
                {email.label} <ArrowUpRight aria-hidden />
              </a>
            )}
            {others.map((link) => (
              <a key={link.key} href={link.href!} target="_blank" rel="noopener noreferrer" className="ed-contact__link">
                {link.label} <ArrowUpRight aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
