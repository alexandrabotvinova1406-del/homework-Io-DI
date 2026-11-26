import { Router, Request, Response, NextFunction } from "express";
import { container } from "../container";
import { BooksRepository } from "../repositories/BooksRepository";

const router = Router();

router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    const books = await repo.getBooks();
    res.json(books);
  } catch (e) {
    next(e);
  }
});

router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    const book = await repo.getBook(req.params.id as string);
    if (!book) {
      res.status(404).json({ message: "Книга не найдена" });
      return;
    }
    res.json(book);
  } catch (e) {
    next(e);
  }
});

router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    const book = await repo.createBook(req.body);
    res.status(201).json(book);
  } catch (e) {
    next(e);
  }
});

router.put("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    const book = await repo.updateBook(req.params.id as string, req.body);
    if (!book) {
      res.status(404).json({ message: "Книга не найдена" });
      return;
    }
    res.json(book);
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    await repo.deleteBook(req.params.id as string);
    res.json("ok");
  } catch (e) {
    next(e);
  }
});

export default router;