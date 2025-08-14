// backend/src/db.js
let posts = []; // en memoria - para un MVP; puedes cambiar a SQLite más adelante

function getAll(){
  // ordenamos por timestamp descendente
  return posts.slice().sort((a,b) => b.createdAt - a.createdAt);
}

function addPost(text){
  const post = {
    id: (Math.random()*1e9)|0,
    text,
    createdAt: Date.now()
  };
  posts.push(post);
  return post;
}

module.exports = { getAll, addPost };
