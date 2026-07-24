import Coverflow from "./Coverflow";

const Arrow = () => (
  <span aria-hidden="true" className="arrow">
    ↗
  </span>
);

function BlogCard({ post, isActive }) {
  return (
    <a
      className={`blog-card${isActive ? " active" : ""}`}
      href={post.href}
      target="_blank"
      rel="noreferrer"
    >
      <div className={`insight-art ${post.tone}`}>
        {post.image ? (
          <img className="insight-image" src={post.image} alt="" />
        ) : (
          <>
            <span>01</span><span>10</span><span>11</span><span>00</span>
          </>
        )}
      </div>
      <div className="blog-card-meta">
        <span className="tag">{post.category}</span>
        <span className="blog-date">{post.date}</span>
      </div>
      <h3>{post.title}</h3>
      <span className="text-link">Read article <Arrow /></span>
    </a>
  );
}

export default function BlogCarousel({ posts }) {
  return (
    <Coverflow
      items={posts}
      getKey={(post) => post.href}
      renderItem={(post, isActive) => (
        <BlogCard post={post} isActive={isActive} />
      )}
    />
  );
}
