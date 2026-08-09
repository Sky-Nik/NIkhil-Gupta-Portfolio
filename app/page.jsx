"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import BlogCarousel from "./components/BlogCarousel";
import Coverflow from "./components/Coverflow";
import FeaturedProjectTile from "./components/FeaturedProjectTile";
import SiteHeader from "./components/SiteHeader";
import { projects } from "./projects-data";

const featuredProjects = projects.filter((project) => project.featured);

const Arrow = ({ direction = "up" }) => (
  <span aria-hidden="true" className={`arrow arrow-${direction}`}>
    ↗
  </span>
);

const expertise = [
  {
    number: "01",
    icon: "⌁",
    title: "Requirements & Discovery",
    copy:
      "Eliciting, structuring, and validating business needs through stakeholder conversations, process mapping, and evidence.",
    tags: ["Stakeholder interviews", "Requirements", "Process mapping"],
  },
  {
    number: "02",
    icon: "▦",
    title: "Data & BI Analytics",
    copy:
      "Building reliable SQL queries, dimensional models, and reporting outputs that turn operational data into clear decisions.",
    tags: ["SQL", "Power BI", "Advanced Excel", "Tableau"],
  },
  {
    number: "03",
    icon: "⌁",
    title: "Predictive Modelling",
    copy:
      "Applying Python and machine learning to forecast demand, surface key drivers, and translate model results into business actions.",
    tags: ["Python", "Scikit-learn", "EDA", "Forecasting"],
  },
  {
    number: "04",
    icon: "↗",
    title: "Process & Reporting",
    copy:
      "Connecting analysis to action with management-ready reporting, cost analysis, workflow improvement, and measurable outcomes.",
    tags: ["Business cases", "KPI design", "Reporting", "Optimisation"],
  },
];

const experience = [
  {
    date: "Jan 2026 — Present",
    role: "Founder & Business Analyst",
    place: "TapCraft Studio · Melbourne",
    logo: "/logos/tapcraft.png",
    detail:
      "Built an internal analytics platform across CRM, inventory, quotations, cost, and live sales; converted acquisition and pricing analysis into 20 first-month clients.",
  },
  {
    date: "Nov 2022 — Jun 2024",
    role: "Business Analyst",
    place: "Upride Networks · Bangalore",
    logo: "/logos/upride_network_private_ltd_logo.jpeg",
    detail:
      "Analysed booking demand and community performance, supporting fleet decisions and operations generating AUD 10,000 in monthly revenue.",
  },
  {
    date: "Aug 2021 — Sep 2022",
    role: "Product Manager",
    place: "Create Protocol",
    logo: "/logos/create.png",
    detail:
      "Used market and competitor research to shape partnerships, increase lead conversion by 15%, and support AUD 22,000 in early-stage funding.",
  },
];

const education = [
  {
    date: "Feb 2025 — Nov 2026",
    role: "Master of Business Analytics",
    place: "Deakin University · Melbourne",
    logo: "/logos/Deakin_University_Logo_2017.svg.webp",
    detail:
      "Focused on data analytics, business intelligence, machine learning in business, and strategic decision-making.",
  },
  {
    date: "Aug 2018 — Aug 2022",
    role: "B.E. Electronics & Communications",
    place: "RV College of Engineering",
    logo: "/logos/logo1747830943224.webp",
    detail:
      "Built a foundation in systems thinking, programming, and technical problem-solving, including published prosthetics research.",
  },
  {
    date: "Apr 2026",
    role: "Data for Decision Makers",
    place: "BCG X · Forage",
    detail:
      "Completed practical work in campaign performance analysis and communicating findings for decision makers.",
  },
];

const toolLogos = [
  { name: "Python", src: "/logos/python.svg" },
  { name: "MySQL", src: "/logos/mysql.svg" },
  { name: "Pandas", src: "/logos/pandas.svg" },
  { name: "Scikit-learn", src: "/logos/scikitlearn.svg" },
  { name: "Power BI", src: "/logos/powerbi.svg" },
  { name: "Tableau", src: "/logos/tableau.svg" },
  { name: "Microsoft Excel", src: "/logos/excel.svg" },
  { name: "Jupyter", src: "/logos/jupyter.svg" },
  { name: "GitHub", src: "/logos/github.svg" },
  { name: "Firebase", src: "/logos/firebase.svg" },
  { name: "HubSpot", src: "/logos/hubspot.svg" },
  { name: "Airtable", src: "/logos/airtable.svg" },
];

const marqueeItems = [
  "Business analytics",
  "Data warehouse",
  "Machine learning",
  "Predictive modelling",
  "Decision intelligence",
];

const insights = [
  {
    category: "Career",
    title: "I built businesses on instinct for six years. Then I went back to school to learn the data.",
    date: "Jul 2026",
    href:
      "https://medium.com/@nikhil191199/i-built-businesses-on-instinct-for-six-years-then-i-went-back-to-school-to-learn-the-data-0cb13c3f1b4c",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*REIWUMBVn0MZcUoRWbgmXQ.png",
    tone: "violet",
  },
  {
    category: "Data Analytics",
    title: "From market basket analysis to real-time recommendations",
    date: "Dec 2025",
    href:
      "https://medium.com/@nikhil191199/from-market-basket-analysis-to-real-time-recommendations-how-your-cart-suggests-what-you-should-33a6c8cefcf2",
    image: "https://miro.medium.com/v2/da:true/resize:fit:1200/0*ltxUazQJSmctZAMs",
    tone: "blue",
  },
  {
    category: "Business Analytics",
    title: "How retailers learn what you'll buy next",
    date: "Nov 2025",
    href:
      "https://medium.com/@nikhil191199/market-basket-analysis-explained-simply-how-retailers-learn-what-youll-buy-next-9b5eeb07cb76",
    image: "https://miro.medium.com/v2/da:true/resize:fit:1200/0*K_sjJgJtYwSDH_tt",
    tone: "lime",
  },
  {
    category: "Melbourne Life",
    title: "15 free places to visit in Melbourne for students (2025 edition)",
    date: "Apr 2025",
    href:
      "https://medium.com/@nikhil191199/15-free-places-to-visit-in-melbourne-for-students-2025-edition-678bef6b2209",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*XET9ywLbuYag6vh2qtd6pw.jpeg",
    tone: "violet",
  },
  {
    category: "Freelancing",
    title: "Cashing in on creativity: 10 ways to make money as a graphic designer",
    date: "Nov 2023",
    href:
      "https://medium.com/@nikhil191199/cashing-in-on-creativity-10-brilliant-ways-to-make-money-as-a-graphic-designer-in-2023-66f61813181e",
    image: "https://miro.medium.com/v2/da:true/resize:fit:1200/0*mdeqkzapppRTmK9V",
    tone: "blue",
  },
  {
    category: "Freelancing",
    title: "Unlocking the art of freelancing: turning your passion into profit",
    date: "Nov 2023",
    href:
      "https://medium.com/@nikhil191199/unlocking-the-art-of-freelancing-turning-your-passion-into-profit-93943aa25732",
    image: "https://miro.medium.com/v2/da:true/resize:fit:1200/0*RX1Kba-kNOL3wm8h",
    tone: "lime",
  },
  {
    category: "Fiction",
    title: "The story of how Earth was destroyed and survivors moved to Mars",
    date: "Sep 2022",
    href:
      "https://medium.com/@nikhil191199/the-story-of-how-earth-was-destroyed-and-survivors-moved-to-mars-5542fef4569a",
    image: "https://miro.medium.com/v2/resize:fit:1024/1*MQfhGeY4MI-x5jj-7c_r-Q.png",
    tone: "violet",
  },
];

function Timeline({ items, children }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`timeline${inView ? " in-view" : ""}`}>
      {items.map((item) => (
        <article className="timeline-item" key={`${item.date}-${item.role}`}>
          <span className="timeline-dot" aria-hidden="true" />
          {item.logo && (
            <img className="timeline-logo" src={item.logo} alt="" />
          )}
          <p className="timeline-place">{item.place}</p>
          <time>{item.date}</time>
          <h4>{item.role}</h4>
          <p>{item.detail}</p>
        </article>
      ))}
      {children}
    </div>
  );
}

export default function Home() {
  const [projectFilter, setProjectFilter] = useState("All");

  const visibleProjects = useMemo(
    () =>
      projectFilter === "All"
        ? featuredProjects
        : featuredProjects.filter((project) => project.category === projectFilter),
    [projectFilter],
  );

  const submitContact = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get("subject") || "Portfolio enquiry");
    const body = encodeURIComponent(
      `Hi Nikhil,\n\n${data.get("message") || ""}\n\nFrom: ${data.get("name") || ""}\nEmail: ${data.get("email") || ""}`,
    );
    window.location.href = `mailto:nikhilgupta.au@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      <SiteHeader />

      <section className="hero section-dark" id="home">
        <div className="hero-left">
          <div className="hero-kicker">
            <div className="hero-avatar">
              <img src="/images/nikhil-gupta.png" alt="" />
            </div>
            <span>↗</span>
            <span>Hi, I am</span>
          </div>
          <h1>
            Nikhil
            <br />
            Gupta <span className="hero-wave" aria-hidden="true">👋</span>
          </h1>
        </div>
        <div className="hero-right">
          <span className="availability"><i /> Open to opportunities</span>
          <p>
            A Melbourne-based business analyst turning complex data into
            decision-ready insights through analytics, data engineering, and machine learning.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="/projects">
              View projects <Arrow />
            </a>
            <a
              className="button button-outline"
              href="/downloads/Nikhil_Gupta_Business_Analyst_Resume.docx"
              download
            >
              Download résumé <span aria-hidden="true">↓</span>
            </a>
            <a className="button button-outline" href="/life-outside-work">
              Life outside work <Arrow />
            </a>
          </div>
        </div>
        <div className="capability-marquee" aria-label="Core capabilities">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-group" aria-hidden={copy === 1} key={copy}>
                {marqueeItems.map((item) => (
                  <span key={`${copy}-${item}`}>
                    {item} <i>✦</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark" id="expertise">
        <div className="section-heading split-heading">
          <p className="section-label">What I do</p>
          <h2>Analytics services built for better decisions</h2>
        </div>
        <div className="expertise-grid">
          {expertise.map((item) => (
            <article className="expertise-card" key={item.title}>
              <div className="card-topline">
                <span className="expertise-icon" aria-hidden="true">{item.icon}</span>
                <span className="card-number">{item.number}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <div className="tag-row">
                {item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-raised" id="projects">
        <div className="section-heading centered-heading">
          <p className="section-label">Selected work</p>
          <h2>Business analytics & AI/ML projects</h2>
          <p className="section-intro">
            A curated set of recruiter-ready case studies with transparent methods,
            working source, and downloadable project documentation.
          </p>
        </div>
        <div className="filter-tabs" role="group" aria-label="Filter projects">
          {["All", "Business Analytics", "AI & ML"].map((filter) => (
            <button
              type="button"
              className={projectFilter === filter ? "active" : ""}
              aria-pressed={projectFilter === filter}
              onClick={() => setProjectFilter(filter)}
              key={filter}
            >
              <span aria-hidden="true" />
              {filter}
            </button>
          ))}
        </div>
        <Coverflow
          className="project-coverflow"
          items={visibleProjects}
          getKey={(project) => project.id}
          renderItem={(project, isActive) => (
            <FeaturedProjectTile project={project} active={isActive} />
          )}
        />
        <div className="explore-projects-wrap">
          <a className="button button-light" href="/projects">
            Explore more projects <Arrow />
          </a>
        </div>
      </section>

      <section className="section section-dark" id="about">
        <div className="about-lead">
          <div>
            <p className="section-label">About me</p>
            <a className="contact-chip" href="mailto:nikhilgupta.au@gmail.com">
              <span className="chip-avatar">
                <img src="/images/nikhil-gupta.png" alt="" />
              </span>
              <span>
                <small>Get in touch</small>
                nikhilgupta.au@gmail.com
              </span>
            </a>
          </div>
          <div>
            <h2>
              Technical depth meets practical business judgement.
            </h2>
            <p>
              I am completing a Master of Business Analytics at Deakin University
              after building ventures and operational systems across technology,
              mobility, and community growth. I bring SQL, Python, ETL, and dimensional
              modelling together with client engagement and stakeholder communication.
            </p>
          </div>
        </div>

        <div className="history-grid">
          <div>
            <h3>Experience</h3>
            <Timeline items={experience}>
              <a
                className="button button-outline linkedin-button"
                href="https://www.linkedin.com/in/nikhil-gupta-au/"
                target="_blank"
                rel="noreferrer"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.62 0 4.29 2.38 4.29 5.48v6.26ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
                </svg>
                LinkedIn
              </a>
            </Timeline>
          </div>
          <div>
            <h3>Education & credentials</h3>
            <Timeline items={education} />
          </div>
        </div>

        <div className="numbers-wrap">
          <h3>The numbers</h3>
          <div className="numbers-grid">
            <div><strong>50K+</strong><span>records processed</span></div>
            <div><strong>500</strong><span>stores analysed</span></div>
            <div><strong>2K+</strong><span>community members</span></div>
            <div><strong>20</strong><span>first-month clients</span></div>
          </div>
        </div>
      </section>

      <section className="section section-raised" id="tools">
        <div className="section-heading split-heading">
          <p className="section-label">Tools</p>
          <h2>The analytics stack I use</h2>
        </div>
        <div className="skill-logo-grid">
          {toolLogos.map((tool) => (
            <div className="skill-logo" key={tool.name}>
              <img src={tool.src} alt="" />
              <span className="skill-logo-label">{tool.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-dark process-section" id="process">
        <div className="section-heading centered-heading">
          <p className="section-label">How I work</p>
          <h2>From business question to useful action</h2>
          <p className="section-intro">
            A practical workflow that keeps the analysis tied to stakeholder needs,
            measurable outcomes, and clear communication.
          </p>
        </div>
        <div className="process-grid">
          <article>
            <span className="process-dot" />
            <h3>1. Discover</h3>
            <p>Clarify the decision, stakeholder, process, success measure, and data constraints.</p>
            <div className="tag-stack">
              <span>Stakeholder interview</span>
              <span>Problem framing</span>
              <span>Requirements</span>
            </div>
          </article>
          <article>
            <span className="process-dot" />
            <h3>2. Analyse</h3>
            <p>Prepare and model the data, test assumptions, compare methods, and trace key drivers.</p>
            <div className="tag-stack">
              <span>Data quality</span>
              <span>SQL & Python</span>
              <span>Model validation</span>
            </div>
          </article>
          <article>
            <span className="process-dot" />
            <h3>3. Deliver</h3>
            <p>Translate evidence into an accessible report, recommendation, and next-step plan.</p>
            <div className="tag-stack">
              <span>Insight story</span>
              <span>Decision support</span>
              <span>Handover</span>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-raised" id="insights">
        <div className="section-heading split-heading">
          <p className="section-label">Latest insights</p>
          <h2>Making analytics easier to understand</h2>
        </div>
        <BlogCarousel posts={insights} />
      </section>

      <section className="section section-dark contact-section" id="contact">
        <div className="contact-copy">
          <p className="section-label">Contact me</p>
          <h2>Let&apos;s talk about the decision you need to make.</h2>
          <p>
            I am open to business analyst, data analyst, and analytics opportunities
            where evidence needs to become practical action.
          </p>
          <div className="contact-links">
            <a href="tel:+61466887948">
              <small>Call</small>
              +61 466 887 948
            </a>
            <a href="mailto:nikhilgupta.au@gmail.com">
              <small>Email</small>
              nikhilgupta.au@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/nikhil-gupta-au/" target="_blank" rel="noreferrer">
              <small>LinkedIn</small>
              Connect with Nikhil <Arrow />
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submitContact}>
          <label>
            <span>Name</span>
            <input name="name" type="text" placeholder="Your name" required />
          </label>
          <label>
            <span>Email address</span>
            <input name="email" type="email" placeholder="you@company.com" required />
          </label>
          <label>
            <span>Subject</span>
            <input name="subject" type="text" placeholder="Role or project" required />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows="5" placeholder="Tell me what you’re working on." required />
          </label>
          <button className="button button-light" type="submit">
            Prepare email <Arrow />
          </button>
        </form>
      </section>

      <footer className="site-footer">
        <div>
          <a className="brand footer-brand" href="#home">
            <img className="brand-mark" src="/logos/nikhil%20logo.png" alt="" />
            <span>NIKHIL GUPTA</span>
          </a>
          <p>Business Analyst · Data & Business Analytics</p>
          <small>© {new Date().getFullYear()} Nikhil Gupta</small>
        </div>
        <div>
          <p className="footer-label">Navigation</p>
          <a href="#expertise">Expertise</a>
          <a href="/projects">Projects</a>
          <a href="#about">About</a>
          <a href="#insights">Insights</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <p className="footer-label">Connect</p>
          <a href="https://github.com/Sky-Nik" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          <a href="https://www.linkedin.com/in/nikhil-gupta-au/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
          <a href="https://medium.com/@nikhil191199" target="_blank" rel="noreferrer">Medium <Arrow /></a>
        </div>
      </footer>
    </main>
  );
}
