import { useState } from 'react';

function LikeButton() {
  const [likes, setLikes] = useState(0);

  // Updater form: each call reads the value as it will be at that moment,
  // not the stale value captured when this render started.
  const handleClick = () => setLikes(prev => prev + 1);

  return (
    <>
      <button onClick={handleClick}>❤️ {likes}</button>
      <button onClick={() => setLikes(0)}>Reset</button>
    </>
  );
}

export default LikeButton;
