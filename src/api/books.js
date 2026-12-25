import express from "express";

export const booksRouter = express.Router();

const books = [
  { id: "1", title: "Things Fall Apart", author: "Chinua Achebe" },
  { id: "2", title: "The River Between", author: "Ngugi wa Thiong'o" }
];

booksRouter.get("/:id", (req, res) => {
  const book = books.find((item) => item.id === req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.status(200).json({ data: book });
});
