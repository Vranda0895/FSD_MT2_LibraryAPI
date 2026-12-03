
const express = require("express");
const app = express();

app.use(express.json());

let books = [
    {
        id: 101,
        title: "Wings of Fire",
        author: "A.P.J. Abdul Kalam",
        genre: "Autobiography",
        publishedYear: 1999,
        available: true
    },
    {
        id: 102,
        title: "The Alchemist",
        author: "Paulo Coelho",
        genre: "Fiction",
        publishedYear: 1988,
        available: true
    },
    {
        id: 103,
        title: "Harry Potter",
        author: "J.K. Rowling",
        genre: "Fantasy",
        publishedYear: 1997,
        available: false
    }
];

// Validation function
function isValidBook(book) {
    return (
        typeof book.title === "string" && book.title.trim() !== "" &&
        typeof book.author === "string" && book.author.trim() !== "" &&
        typeof book.genre === "string" && book.genre.trim() !== "" &&
        Number.isInteger(book.publishedYear) &&
        typeof book.available === "boolean"
    );
}

// 1. GET all books
app.get("/api/books", (req, res) => {
    res.status(200).json(books);
});

// 2. POST a new book
app.post("/api/books", (req, res) => {
    const { title, author, genre, publishedYear, available } = req.body;

    if (!isValidBook(req.body)) {
        return res.status(400).json({
            message: "Invalid book data. All fields are required."
        });
    }

    const newBook = {
        id: Math.max(...books.map(book => book.id), 100) + 1,
        title: title.trim(),
        author: author.trim(),
        genre: genre.trim(),
        publishedYear,
        available
    };

    books.push(newBook);

    res.status(201).json(newBook);
});

// 3. GET books by author (filter route before ID route)
app.get("/api/books/filter", (req, res) => {
    const author = req.query.author;

    if (!author) {
        return res.status(400).json({
            message: "Please provide author query parameter."
        });
    }

    const result = books.filter(book =>
        book.author.toLowerCase() === author.trim().toLowerCase()
    );

    res.status(200).json(result);
});

// 4. GET book by ID
app.get("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);

    const book = books.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.status(200).json(book);
});

// 5. PUT update book
app.put("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    if (!isValidBook(req.body)) {
        return res.status(400).json({
            message: "Invalid book data. All fields are required."
        });
    }

    books[index] = {
        id,
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        genre: req.body.genre.trim(),
        publishedYear: req.body.publishedYear,
        available: req.body.available
    };

    res.status(200).json(books[index]);
});

// 6. DELETE book
app.delete("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    books.splice(index, 1);

    res.status(200).json({
        message: "Book deleted successfully"
    });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
