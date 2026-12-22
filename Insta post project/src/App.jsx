import React from 'react';
import Post from './post';
import './App.css';

const App = () => {
  return (
    <div className='posts'>
      <h1>Mini Image Feed</h1>
      <Post image="https://picsum.photos/300/200?seed=1" name="Khushi" />
      <Post image="https://picsum.photos/300/200?seed=2" name="Nature" />
      <Post image="https://picsum.photos/300/200?seed=3" name="Flower" />
    </div>
  );
};

export default App;
