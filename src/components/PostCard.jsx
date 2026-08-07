function PostCard({ post, onLike, onDelete }) {
  return (
    <article className="post-card">
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>

      <div className="post-meta">
        <span>By {post.author}</span>
        <span>{post.date}</span>
      </div>

      <div className="post-actions">
        {/* Arrow function because we need to pass an argument.
            onClick={onLike(post.id)} would CALL it during render instead. */}
        <button
          className={post.likedByMe ? "btn btn-liked" : "btn btn-ghost"}
          onClick={() => onLike(post.id)}
          aria-pressed={post.likedByMe}
        >
          {post.likedByMe ? "❤️" : "🤍"} {post.likes}
        </button>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(post.id)}
          aria-label={`Delete post: ${post.title}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default PostCard;
