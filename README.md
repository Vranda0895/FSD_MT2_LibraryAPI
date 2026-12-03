
# Library Book Management API

## Description
A REST API developed using Node.js and Express.js.
It manages library books using an in-memory JavaScript array.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman

## Installation

1. Clone the repository.
2. Run:

   npm install

3. Start the server:

   node server.js

## Server URL
http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/books | Get all books |
| POST | /api/books | Add a book |
| GET | /api/books/:id | Get book by ID |
| PUT | /api/books/:id | Update a book |
| DELETE | /api/books/:id | Delete a book |
| GET | /api/books/filter?author=value | Filter by author |

## Note
All records are stored in an in-memory JavaScript array.
