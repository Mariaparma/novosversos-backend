const NewsModel = require("../models/newsModel");

// Listar todas as notícias
const getAllNews = async (req, res) => {
  try {
    const news = await NewsModel.getNews();

    res.status(200).json({
      message: "Lista de notícias recuperada com sucesso",
      total: news.length,
      data: news
    });
  } catch (err) {
    console.error("Erro ao buscar notícias:", err);
    res.status(500).json({
      error: "Erro ao buscar notícias",
      details: err.message
    });
  }
};

// Buscar notícia por ID
const getNoticiaById = async (req, res) => {
  try {
    const { id } = req.params;
    const noticia = await NewsModel.getNewsById(id);

    if (!noticia) {
      return res.status(404).json({ error: "Notícia não encontrada" });
    }

    res.status(200).json(noticia);
  } catch (error) {
    console.error("Erro ao buscar notícia por ID:", error);
    res.status(500).json({ error: "Erro ao buscar notícia" });
  }
};

// Criar notícia
const createNoticia = async (req, res) => {
  try {
    const { image, title, subtitle, content, author, date } = req.body;

    const noticia = await NewsModel.createNews(image, title, subtitle, content, author, date);

    res.status(201).json({
      message: "Notícia criada com sucesso",
      data: noticia
    });
  } catch (error) {
    console.error("Erro ao criar notícia:", error);
    res.status(500).json({ message: "Erro ao criar notícia" });
  }
};

// Deletar notícia
const deleteNoticia = async (req, res) => {
  try {
    const noticia = await NewsModel.deleteNews(req.params.id);

    if (!noticia) {
      return res.status(404).json({ message: "Notícia não encontrada!" });
    }

    res.status(200).json({
      message: "Notícia deletada com sucesso!",
      data: noticia
    });
  } catch (error) {
    console.error("Erro ao deletar notícia:", error);
    res.status(500).json({ message: "Erro ao deletar notícia" });
  }
};

// Atualizar notícia
const updateNoticia = async (req, res) => {
  try {
    const { image, content } = req.body;

    const updated = await NewsModel.updateNews(req.params.id, image, content);

    if (!updated) {
      return res.status(404).json({ message: "Notícia não encontrada!" });
    }

    res.status(200).json({
      message: "Notícia atualizada com sucesso!",
      data: updated
    });
  } catch (error) {
    console.error("Erro ao atualizar notícia:", error);
    res.status(500).json({ message: "Erro ao atualizar notícia" });
  }
};

module.exports = {
  getAllNews,
  getNoticiaById,
  createNoticia,
  deleteNoticia,
  updateNoticia
};
