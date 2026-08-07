// Pure display. No state of its own — everything arrives as props.
function Stats({ postCount, totalLikes }) {
  return (
    <div className="stats">
      <span>
        <strong>{postCount}</strong>{" "}
        {postCount === 1 ? 'post' : 'posts'}
      </span>

      <span>
        <strong>{totalLikes}</strong> total{' '}
        {totalLikes === 1 ? 'like' : 'likes'}
      </span>
    </div>
  );
}

export default Stats;
