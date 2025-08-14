import React, { useEffect, useState } from 'react';
import PostForm from './components/PostForm';

export default function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('/api/posts')
      .then((res) => res.json())
      .then(setPosts)
      .catch(() => alert('Error cargando posts'));
  }, []);

  const addPost = (post) => {
    setPosts([post, ...posts]);
  };

  return (
    <div style={{ maxWidth: 600, margin: '1rem auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Micro-Blog ESPE</h1>
      <PostForm onNewPost={addPost} />
      <hr />
      <div>
        {posts.map((p) => (
          <div
            key={p.id}
            style={{ border: '1px solid #ccc', borderRadius: 5, padding: 10, marginBottom: 10 }}
          >
            <div style={{ fontSize: 12, color: '#666' }}>
              {new Date(p.createdAt).toLocaleString()}
            </div>
            <div>{p.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
