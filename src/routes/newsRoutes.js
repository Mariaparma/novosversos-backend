const express = require("express");
const router = express.Router();
const newsController = require("../controllers/newsController");

router.get("/", newsController.getAllNews);
router.get("/:id", newsController.getNoticiaById);
router.post("/", newsController.createNoticia);
router.put("/:id", newsController.updateNoticia);
router.delete("/:id", newsController.deleteNoticia);

module.exports = router;
