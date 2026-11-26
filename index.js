require("reflect-metadata");
const express = require("express");
const mongoose = require("mongoose");
const booksRouter = require("./routes/books");

const app = express();
app.use(express.json());

app.use("/api/books", booksRouter);

const PORT = process.env.PORT || 3000;
const DB_URL = process.env.DB_URL || "mongodb://localhost:27017/library";

async function start() {
  try {
    await mongoose.connect(DB_URL);
    app.listen(PORT, () => {
      console.log(`Сервер запущен на порту ${PORT}`);
    });
  } catch (e) {
    console.error("Ошибка запуска:", e);
  }
}

start();
