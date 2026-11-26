import { injectable } from "inversify";
import { Book, IBook } from "../models/Book";

export interface CreateBookDto {
  title: string;
  description?: string;
  authors?: string;
  favorite?: string;
  fileCover?: string;
  fileName?: string;
}

@injectable()
export class BooksRepository {
  async createBook(data: CreateBookDto): Promise<IBook> {
    const book = new Book(data);
    await book.save();
    return book;
  }

  async getBook(id: string): Promise<IBook | null> {
    return await Book.findById(id).select("-__v");
  }

  async getBooks(): Promise<IBook[]> {
    return await Book.find().select("-__v");
  }

  async updateBook(id: string, data: Partial<CreateBookDto>): Promise<IBook | null> {
    return await Book.findByIdAndUpdate(id, data, { new: true }).select("-__v");
  }

  async deleteBook(id: string): Promise<void> {
    await Book.deleteOne({ _id: id });
  }
}
