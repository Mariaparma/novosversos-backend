const EventModel = require('../models/newsModel');

const getAllNews = async (req, res) => {
    try {
        const { name } = req.query;
        const news = await EventModel.getNews(name);
        res.json(news);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar noticias' });
    }
}

const getNoticiaById = async (req, res) => {
    const { id } = req.params;
    try {
        const noticia = await NewsModel.getNews(id);
        if (!noticia) {
            return res.status(404).json({ error: 'Noticias não encontradas' });
        }
        res.json(noticia);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar Noticias' });
    }
};

const createNoticia = async (req, res) => {
    try {
        const { image, title, subtitle, content, author, date } = req.body;
        const noticia = await NoticiaModel.createNoticia(image, title, subtitle, content, author, date);
        res.status(201).json(noticia);
    } catch (error) {
        console.error(error)
        if (error.code === "23505") {
            return res.status(400).json({ message: "Essa noticia já existe!"});
        }
        res.status(500).json({ message: "Erro ao criar a noticia" });
    }
};

const deleteNoticia = async (req, res) => {
    try {
        const noticia = await NoticiaModel.deleteNoticia(req.params.id);
        if (!noticia) {
            return res.status(404).json({ message: "Noticia não foi encontrada!"});
        }
        return res.status(200).json({ message: "Noticia deletada com sucesso!", noticia });
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Erro ao noticia!"});
    }
};

const updateNoticia = async (req, res) => {
    try {
        const { image, content} = req.body;
        const updateNoticia = await NoticiaModel.updateNoticia(req.params.id, image, content);
        if (!updateNoticia) {
            return res.status(404).json({ message: "Noticia não encontrada!"});
        }
        res.json(updateNoticia);
    } catch (error) {
        res.status(500).json({ message: "Erro ao atualizar noticia!"});
    }
};



module.exports = { getAllNews, getNoticiaById, createNoticia, deleteNoticia, updateNoticia }