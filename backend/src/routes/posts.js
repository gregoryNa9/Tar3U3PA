// backend/src/routes/posts.js
const express = require('express');
const router = express.Router();
const { getAll, addPost } = require('../db');

router.get('/', (req, res) => {
  const posts = getAll();
  res.json(posts);
});

router.post('/', (req, res) => {
  const { text } = req.body;
  if (!text || text.length === 0 || text.length > 280) {
    return res.status(400).json({ error: 'Texto inválido' });
  }
  const newPost = addPost(text);
  res.status(201).json(newPost);
});

module.exports = router;
