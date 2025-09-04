const pool = require("../config/database");

const getNews = async () => {
  const result = await pool.query("SELECT * FROM news ORDER BY date DESC");
  return result.rows;
};

const getNewsById = async (id) => {
  const result = await pool.query("SELECT * FROM news WHERE id = $1", [id]);
  return result.rows[0];
};

const createNews = async (image, title, subtitle, content, author, date) => {
  const result = await pool.query(
    "INSERT INTO news (image, title, subtitle, content, author, date) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [image, title, subtitle, content, author, date]
  );
  return result.rows[0];
};

const deleteNews = async (id) => {
  const result = await pool.query("DELETE FROM news WHERE id = $1 RETURNING *", [id]);
  return result.rows[0];
};

const updateNews = async (id, image, content) => {
  const result = await pool.query(
    "UPDATE news SET image = $1, content = $2 WHERE id = $3 RETURNING *",
    [image, content, id]
  );
  return result.rows[0];
};

module.exports = { getNews, getNewsById, createNews, deleteNews, updateNews };
