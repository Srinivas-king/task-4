"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchBooks = searchBooks;
exports.searchBooksAsync = searchBooksAsync;
// Generic search function
function searchBooks(books, predicate) {
    return books.filter(predicate);
}
// Async search with delay
async function searchBooksAsync(books, predicate, delay = 500) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(searchBooks(books, predicate));
        }, delay);
    });
}
