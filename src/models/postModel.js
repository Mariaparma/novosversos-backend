const pool = require("../config/database.js");

const getPosts = async () => {
  const result = await pool.query("SELECT * FROM posts ORDER BY created_at DESC");
  return result.rows;
};

const getPostById = async (id) => {
  const result = await pool.query("SELECT * FROM posts WHERE id = $1", [id]);
  return result.rows[0];
};

const createPost = async (name, message, image, likes = 0, tags = null, is_featured = false, location = null) => {
  const result = await pool.query(
    `INSERT INTO posts (name, message, image, likes, tags, is_featured, location)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    [name, message, image, likes, tags, is_featured, location]
  );
  return result.rows[0];
};

const updatePost = async (id, name, message, image, likes, tags, is_featured, location) => {
  const result = await pool.query(
    `UPDATE posts SET name=$1, message=$2, image=$3, likes=$4, tags=$5, is_featured=$6, location=$7
     WHERE id=$8 RETURNING *`,
    [name, message, image, likes, tags, is_featured, location, id]
  );
  return result.rows[0];
};

const deletePost = async (id) => {
  const result = await pool.query("DELETE FROM posts WHERE id = $1 RETURNING *", [id]);
  if (result.rowCount === 0) return { error: "Post não encontrado." };
  return { message: "Post deletado com sucesso." };
};

module.exports = { getPosts, getPostById, createPost, updatePost, deletePost };
