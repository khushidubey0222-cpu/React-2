import React, { useState } from 'react';

const Post = (props) => {
  const [likes, setLikes] = useState(0);

  const handleLikes = () => {
    setLikes(likes + 1);
  };

  console.log(likes);

  return (
    <div>
      <p>{props.name}</p>
      <img src={props.image} alt={props.name} />
      <button onClick={handleLikes}>likes {likes}</button>
    </div>
  );
};

export default Post;
