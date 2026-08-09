import SiteHeader from "../components/SiteHeader";

export const metadata = {
  title: "Life Outside Work | Nikhil Gupta",
  description:
    "Travel, photography, golf, flying, and scuba diving — what Nikhil Gupta gets up to outside business analytics.",
};

const videos = [
  { id: "n-enEnAfaEM", title: "Life outside work video 1" },
  { id: "II1CRQ961dw", title: "Life outside work video 2" },
  { id: "DhDr0wACjng", title: "Life outside work video 3" },
];

const gallery = [
  "/images/life/travel-twelve-apostles.jpg",
  "/images/life/flying-cockpit-gauges.jpg",
  "/images/life/photography-koala.jpg",
  "/images/life/golf-driving-range.jpg",
  "/images/life/scuba-reef.jpg",
  "/images/life/travel-lake-overlook.jpg",
  "/images/life/flying-wing-coast.jpg",
  "/images/life/photography-penguin.jpg",
  "/images/life/travel-aerial-beach.jpg",
  "/images/life/photography-sun.jpg",
  "/images/life/flying-drone-launch.jpg",
  "/images/life/travel-melbourne-zoo.jpg",
  "/images/life/photography-goanna.jpg",
  "/images/life/photography-ferris-wheel.jpg",
  "/images/life/photography-car.jpg",
  "/images/life/travel-family-roadtrip.jpg",
  "/images/life/photography-aerial-melbourne.jpg",
  "/images/life/flying-cockpit-selfie.jpg",
  "/images/life/travel-aerial-campus.jpg",
  "/images/life/travel-reservoir.jpg",
  "/images/life/travel-gondola.jpg",
  "/images/life/photography-twelve-apostles-2.jpg",
  "/images/life/photography-twelve-apostles-3.jpg",
  "/images/life/travel-yarra-boat.jpg",
  "/images/life/travel-car-ocean.jpg",
  "/images/life/flying-fort-aerial-1.jpg",
  "/images/life/flying-marina-1.jpg",
  "/images/life/flying-marina-2.jpg",
  "/images/life/flying-headland.jpg",
  "/images/life/flying-beach-aerial.jpg",
  "/images/life/flying-pier-topdown.jpg",
  "/images/life/flying-fort-aerial-2.jpg",
  "/images/life/flying-mountain.jpg",
  "/images/life/travel-apartment-complex.jpg",
  "/images/life/flying-sandbar.jpg",
  "/images/life/photography-full-moon.jpg",
  "/images/life/photography-half-moon-1.jpg",
  "/images/life/photography-half-moon-2.jpg",
];

export default function LifeOutsideWorkPage() {
  return (
    <main>
      <SiteHeader />

      <section className="gallery-hero section-dark">
        <p className="section-label">Off the clock</p>
        <div className="gallery-hero-frame">
          <div className="gallery-intro-box">
            <h1>
              Life
              <br />
              outside work.
            </h1>
            <p>
              Travel stories, photography, golf, flying, and scuba diving —
              the things that keep me curious when I step away from the data.
            </p>
          </div>
          <div className="gallery-hero-photo">
            <img src="/images/life/hero-cliffs.jpg" alt="Nikhil at the Pinnacles lookout, Phillip Island" />
          </div>
          <a className="gallery-compass" href="#gallery" aria-label="Scroll to gallery">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0l2.6 8.6L23 12l-8.4 3.4L12 24l-2.6-8.6L1 12l8.4-3.4L12 0Z" />
            </svg>
          </a>
          <span className="gallery-scroll-hint">
            Scroll down to
            <br />
            see the moments
          </span>
        </div>
      </section>

      <section className="section section-dark" id="gallery">
        <div className="section-heading centered-heading">
          <p className="section-label">The gallery</p>
          <h2>Moments from the road, the cockpit, and the reef</h2>
        </div>
        <div className="photo-masonry">
          {gallery.map((src) => (
            <figure className="photo-tile" key={src}>
              <img src={src} alt="" loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </section>

      <section className="section section-raised" id="video">
        <div className="section-heading centered-heading">
          <p className="section-label">On video</p>
          <h2>Watch it instead</h2>
        </div>
        <div className="video-grid">
          {videos.map((video) => (
            <div className="video-embed" key={video.id}>
              <iframe
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ))}
        </div>
      </section>

      <section className="projects-contact section-dark">
        <p>Want to hear the stories behind the photos?</p>
        <h2>Let&apos;s talk about it.</h2>
        <a className="button button-light" href="mailto:nikhilgupta.au@gmail.com">
          Get in touch <span aria-hidden="true">↗</span>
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