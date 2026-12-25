import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button type="button" onClick={() => setLikes((currentLikes) => currentLikes + 1)}>
      Likes: {likes}
    </button>
  );
}
