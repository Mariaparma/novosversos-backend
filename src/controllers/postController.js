const postModel = require("../models/postModel.js");

const getAllPosts = async (req, res) => {
  try {
    const posts = await postModel.getPosts();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar posts." });
  }
};

const getPost = async (req, res) => {
  try {
    const post = await postModel.getPostById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post não encontrado." });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar post." });
  }
};

const createPost = async (req, res) => {
  try {
    const { name, message, image, likes, tags, is_featured, location } = req.body;
    if (!name || !message || !image) {
      return res.status(400).json({ message: "Nome, mensagem e imagem são obrigatórios!" });
    }
    const newPost = await postModel.createPost(name, message, image, likes, tags, is_featured, location);
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar post." });
  }
};

const updatePost = async (req, res) => {
  try {
    const { name, message, image, likes, tags, is_featured, location } = req.body;
    const updatedPost = await postModel.updatePost(req.params.id, name, message, image, likes, tags, is_featured, location);
    if (!updatedPost) return res.status(404).json({ message: "Post não encontrado." });
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar post." });
  }
};

const deletePost = async (req, res) => {
  try {
    const message = await postModel.deletePost(req.params.id);
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar post." });
  }
};

module.exports = { getAllPosts, getPost, createPost, updatePost, deletePost };
