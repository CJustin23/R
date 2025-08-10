"use strict";
class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    updateBook(id, title, author) {
        const book = this.books.find((b) => b.id === id);
        if (book) {
            book.title = title;
            book.author = author;
        }
    }
    printBooks() {
        this.books.forEach((book) => {
            console.log(`ID: ${book.id}, Title: ${book.title}, Author: ${book.author}`);
        });
    }
}
const library = new Library();
library.addBook(new Book(1, "Book 1", "Author 1"));
library.addBook(new Book(2, "Book 2", "Author 2"));
library.addBook(new Book(3, "Book 3", "Author 3"));
library.updateBook(2, "Updated Book 2", "Updated Author 2");
library.printBooks();
