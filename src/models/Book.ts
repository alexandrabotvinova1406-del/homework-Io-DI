import { Schema, model, Document } from "mongoose";

export interface IBook extends Document {
  title: string;
  description: string;
  authors: string;
  favorite: string;
  fileCover: string;
  fileName: string;
}

const bookSchema = new Schema<IBook>({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  authors: { type: String, default: "" },
  favorite: { type: String, default: "" },
  fileCover: { type: String, default: "" },
  fileName: { type: String, default: "" },
});

export const Book = model<IBook>("Book", bookSchema);