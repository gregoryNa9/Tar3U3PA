import React, { useState } from 'react';

export default function PostForm({ onNewPost }) {
  const [text, setText] = useState('');
  const maxLength = 280;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() || text.length > maxLength) {
      alert('El mensaje debe tener entre 1 y 280 caracteres');
      return;
    }

    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error('Error al publicar');

      const newPost = await res.json();
      onNewPost(newPost);
      setText('');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        rows={4}
        maxLength={maxLength}
        placeholder="Escribe tu mensaje aquí (máx 280 caracteres)"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: '100%', padding: 8, fontSize: 14, borderRadius: 5, borderColor: '#ccc' }}
      />
      <div style={{ textAlign: 'right', marginBottom: 8 }}>
        {text.length} / {maxLength}
      </div>
      <button type="submit" disabled={!text.trim()}>
        Publicar
      </button>
    </form>
  );
}
