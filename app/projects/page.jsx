import ProjectListItem from "../components/ProjectListItem";
import SiteHeader from "../components/SiteHeader";
import { projects } from "../projects-data";

export const metadata = {
  title: "Projects | Nikhil Gupta",
  description:
    "Business analytics, data warehousing, and machine-learning projects by Nikhil Gupta, with source code and downloadable reports.",
};

export default function ProjectsPage() {
  return (
    <main>
      <SiteHeader />

      <section className="projects-page-hero section-dark">
        <p className="section-label">Project archive</p>
        <h1>
          Evidence,
          <br />
          not decoration.
        </h1>
        <div className="projects-page-intro">
          <p>
            A focused collection of business analytics and AI/ML work, with the
            source, methods, outcomes, and recruiter-ready documentation attached.
          </p>
          <a className="button button-light" href="#all-projects">
            Explore the work <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <div className="capability-marquee project-marquee" aria-label="Project disciplines">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" aria-hidden={copy === 1} key={copy}>
              {[
                "Business analytics",
                "Data warehouse",
                "Machine learning",
                "Predictive modelling",
                "Decision intelligence",
              ].map((item) => (
                <span key={`${copy}-${item}`}>
                  {item} <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section section-raised projects-archive" id="all-projects">
        <div className="section-heading split-heading">
          <p className="section-label">All projects</p>
          <div>
            <h2>Built to answer real business questions</h2>
            <p className="section-intro archive-intro">
              Every case study below includes working GitHub source and a report
              you can download, review, or share.
            </p>
          </div>
        </div>
        <div className="project-index-list">
          {projects.map((project, index) => (
            <ProjectListItem project={project} index={index} key={project.id} />
          ))}
        </div>
      </section>

      <section className="projects-contact section-dark">
        <p>Have a role or analytics problem in mind?</p>
        <h2>Let&apos;s turn the question into evidence.</h2>
        <a className="button button-light" href="mailto:nikhilgupta.au@gmail.com">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer compact-footer">
        <div>
          <a className="brand footer-brand" href="/">
            <img className="brand-mark" src="/logos/nikhil%20logo.png" alt="" />
            <span>NIKHIL GUPTA</span>
          </a>
          <p>Business Analyst · Data & Business Analytics</p>
          <small>© {new Date().getFullYear()} Nikhil Gupta</small>
        </div>
        <div>
          <p className="footer-label">Connect</p>
          <a href="https://github.com/Sky-Nik" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/nikhil-gupta-au/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
