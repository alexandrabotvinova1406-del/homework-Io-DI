const { decorate, injectable } = require("inversify");
const Book = require("../models/Book");

class BooksRepository {
  async createBook(data) {
    const book = new Book(data);
    await book.save();
    return book;
  }

  async getBook(id) {
    return await Book.findById(id).select("-__v");
  }

  async getBooks() {
    return await Book.find().select("-__v");
  }

  async updateBook(id, data) {
    return await Book.findByIdAndUpdate(id, data, { new: true }).select("-__v");
  }

  async deleteBook(id) {
    await Book.deleteOne({ _id: id });
  }
}

decorate(injectable(), BooksRepository);

module.exports = BooksRepository;