// backend/src/index.js
const express = require('express');
const bodyParser = require('body-parser');
const postsRouter = require('./routes/posts');

const app = express();
app.use(bodyParser.json());
app.use('/api/posts', postsRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));

module.exports = app; // export para tests
