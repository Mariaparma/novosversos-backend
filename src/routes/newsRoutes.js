const express = require("express");
const router = express.Router();
const newsController = require("../controllers/newsController");


router.get("/", newsController.getAllNews);
router.get("/news/:id", newsController.getNoticia);
router.post("/news", newsController.createNoticia);
router.put("/news/:id", newsController.updateNoticia);
router.delete("/news/:id", newsController.deleteNoticia);

module.exports = router;

 