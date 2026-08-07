import PostCard from './PostCard';

// Holds no state. It receives data and passes the callbacks straight through.
function PostList({ posts, onLike, onDelete }) {
  return (
    <div className="post-list">
      {posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          onLike={onLike}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default PostList;
