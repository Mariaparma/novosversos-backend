const NewsModel = require("../models/newsModel");

// Listar todas as notícias
const getAllNews = async (req, res) => {
  try {
    const news = await NewsModel.getNews();
    res.json(news);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar notícias" });
  }
};

// Buscar notícia por ID
const getNoticiaById = async (req, res) => {
  try {
    const { id } = req.params;
    const noticia = await NewsModel.getNewsById(id);
    if (!noticia) return res.status(404).json({ error: "Notícia não encontrada" });
    res.json(noticia);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar notícia" });
  }
};

// Criar notícia
const createNoticia = async (req, res) => {
  try {
    const { image, title, subtitle, content, author, date } = req.body;
    const noticia = await NewsModel.createNews(image, title, subtitle, content, author, date);
    res.status(201).json(noticia);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao criar notícia" });
  }
};

// Deletar notícia
const deleteNoticia = async (req, res) => {
  try {
    const noticia = await NewsModel.deleteNews(req.params.id);
    if (!noticia) return res.status(404).json({ message: "Notícia não encontrada!" });
    res.json({ message: "Notícia deletada com sucesso!", noticia });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao deletar notícia" });
  }
};

// Atualizar notícia
const updateNoticia = async (req, res) => {
  try {
    const { image, content } = req.body;
    const updated = await NewsModel.updateNews(req.params.id, image, content);
    if (!updated) return res.status(404).json({ message: "Notícia não encontrada!" });
    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao atualizar notícia" });
  }
};

module.exports = { getAllNews, getNoticiaById, createNoticia, deleteNoticia, updateNoticia };
