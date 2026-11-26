const router = require("express").Router();
const container = require("../container");
const BooksRepository = require("../repositories/BooksRepository");

// Все книги
router.get("/", async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);
    const books = await repo.getBooks();
    res.json(books);
  } catch (e) {
    next(e);
  }
});

// По ID
router.get("/:id", async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);
    const book = await repo.getBook(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Книга не найдена" });
    }
    res.json(book);
  } catch (e) {
    next(e);
  }
});

// Создать Новую
router.post("/", async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);
    const book = await repo.createBook(req.body);
    res.status(201).json(book);
  } catch (e) {
    next(e);
  }
});

// Обновить
router.put("/:id", async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);
    const book = await repo.updateBook(req.params.id, req.body);
    if (!book) {
      return res.status(404).json({ message: "Книга не найдена" });
    }
    res.json(book);
  } catch (e) {
    next(e);
  }
});

// Удалить
router.delete("/:id", async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);
    await repo.deleteBook(req.params.id);
    res.json("ok");
  } catch (e) {
    next(e);
  }
});

module.exports = router;
