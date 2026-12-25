import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/api/server.js";

describe("GET /api/books/:id", () => {
  it("returns an existing book", async () => {
    const response = await request(app).get("/api/books/1");

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual({
      id: "1",
      title: "Things Fall Apart",
      author: "Chinua Achebe"
    });
  });

  it("returns 404 when the book does not exist", async () => {
    const response = await request(app).get("/api/books/999");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: "Book not found" });
  });
});
