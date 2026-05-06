import { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
  };

  return (
    <div>
      <button onClick={toggleLike}>
        {liked ? "❤️" : "🤍"}
      </button>
    </div>
  );
}

export default LikeButton;