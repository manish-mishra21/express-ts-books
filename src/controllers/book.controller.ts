import { Request, Response } from "express";
import Book from "../models/book.model";

export const createBook = async (req: Request, res: Response) => {
  try {
    const book = new Book(req.body);
    const saved = await book.save();
    return res.status(201).json(saved);
  } catch (err: any) {
    return res.status(400).json({ error: err.message || err });
  }
};

export const getBooks = async (_req: Request, res: Response) => {
  const books = await Book.find().sort({ createdAt: -1 });
  return res.json(books);
};

export const getBookById = async (req: Request, res: Response) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  return res.json(book);
};

export const updateBook = async (req: Request, res: Response) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!book) return res.status(404).json({ error: "Book not found" });
  return res.json(book);
};

export const deleteBook = async (req: Request, res: Response) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  return res.json({ message: "Book deleted" });
};
