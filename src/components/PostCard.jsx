function PostCard({ title, excerpt, author, date, featured = false }) {
  return (
    <article className="post-card">
      <h3>
        {title}
        {featured && <span className="badge">⭐ Featured</span>}
      </h3>
      <p>{excerpt}</p>
      <div className="post-meta">
        <span>By {author}</span>
        <span>{date}</span>
      </div>
    </article>
  );
}

export default PostCard;

