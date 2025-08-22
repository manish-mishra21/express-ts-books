import mongoose, { Schema, Document } from "mongoose";

export interface IBook extends Document {
  title: string;
  author?: string;
  publishedYear?: number;
  genre?: string;
}

const BookSchema: Schema = new Schema({
  title: { type: String, required: true },
  author: { type: String },
  publishedYear: { type: Number },
  genre: { type: String },
}, { timestamps: true });

export default mongoose.model<IBook>("Book", BookSchema);
