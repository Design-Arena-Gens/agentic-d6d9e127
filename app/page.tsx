import { SectionHeading } from './components/SectionHeading';
import { ProjectCard } from './components/ProjectCard';
import { TimelineItem } from './components/TimelineItem';

const FEATURED_PROJECTS = [
  {
    title: 'Aurora Notes',
    description:
      'Cross-device notebook that syncs instantly and guides teams through research synthesis with AI assisted tagging.',
    tags: ['React Native', 'Realtime Sync', 'AI'],
    link: 'https://example.com/aurora',
  },
  {
    title: 'Sierra Analytics',
    description:
      'Self-serve analytics platform that helps product teams measure experiment impact and ship faster insights.',
    tags: ['Next.js', 'Design Systems', 'Data Viz'],
    link: 'https://example.com/sierra',
  },
  {
    title: 'Northwind OS Website',
    description:
      'Marketing site for a developer-focused operating system, featuring interactive product storytelling.',
    tags: ['Storytelling', 'Animation', 'CMS'],
    link: 'https://example.com/northwind',
  },
];

const SKILLS = [
  'Product Strategy',
  'Interaction Design',
  'Prototyping',
  'Design Systems',
  'Frontend Engineering',
  'Accessibility',
  'Team Leadership',
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <p className="section-heading">Hello, I&apos;m Alex</p>
          <h1>Design-led engineer crafting thoughtful product experiences.</h1>
          <p>
            I help early-stage teams translate complex problems into elegant product journeys. With a hybrid background in
            product design and full-stack engineering, I bridge strategy and execution to build tools people love using every day.
          </p>
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View Selected Work
          </a>
          <a className="button button-ghost" href="#contact">
            Download CV
          </a>
        </div>
      </section>

      <section id="about">
        <SectionHeading label="About" />
        <div className="grid-two">
          <div className="card">
            <h3>Design + Engineering</h3>
            <p>
              Over the past eight years, I&apos;ve shaped product experiences for startups and global orgs alike. My approach balances
              discovery with delivery—grounded in research, rapid prototyping, and crisp implementation.
            </p>
          </div>
          <div className="card">
            <h3>Currently</h3>
            <p>
              Leading product design at Lumen Labs where we&apos;re reimagining the future of asynchronous collaboration. I guide the
              design practice, mentor designers, and still ship code when it unlocks momentum.
            </p>
          </div>
        </div>
      </section>

      <section id="projects">
        <SectionHeading label="Selected Work" />
        <div className="grid-two">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>

      <section id="experience">
        <SectionHeading label="Experience" />
        <div className="grid-two">
          <div className="card" style={{ gap: '28px' }}>
            <TimelineItem
              role="Head of Product Design"
              company="Lumen Labs"
              period="2021 — Present"
              description="Scaling a distributed design org while delivering multi-platform collaboration tools used by 40k+ teams."
            />
            <TimelineItem
              role="Product Designer"
              company="Waypoint"
              period="2018 — 2021"
              description="Led the design system and web experience for an automated logistics platform now powering $2B in shipments."
            />
            <TimelineItem
              role="Product Engineer"
              company="Freelance"
              period="2016 — 2018"
              description="Partnered with startups to ship MVPs, dashboards, and brand sites across fintech, health, and creator economy."
            />
          </div>
          <div className="card">
            <h3>Capabilities</h3>
            <div className="tag-list">
              {SKILLS.map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                </span>
              ))}
            </div>
            <p>
              I thrive in ambiguous spaces—shaping product vision, making sense of complex systems, and collaborating tightly with
              engineering to deliver craft at speed.
            </p>
          </div>
        </div>
      </section>

      <section id="contact">
        <SectionHeading label="Let&apos;s Collaborate" />
        <div className="contact-card">
          <div>
            <h2>Building something ambitious?</h2>
            <p>
              I&apos;m open to select product collaborations, advisory roles, and speaking invitations. Let&apos;s chat about your roadmap and
              how I can help accelerate it.
            </p>
          </div>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:alex@taylordesign.studio">
              Email Me
            </a>
            <a className="button button-ghost" href="https://cal.com" target="_blank" rel="noopener noreferrer">
              Schedule Intro Call
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Alex Taylor. Crafted with curiosity in Portland.</p>
        <nav>
          <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">
            Dribbble
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </nav>
      </footer>
    </main>
  );
}
