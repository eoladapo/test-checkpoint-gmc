import express from "express";
import { booksRouter } from "./books.js";

const app = express();

app.use(express.json());
app.use("/api/books", booksRouter);

export default app;
