"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookStatus = void 0;
exports.isScienceBook = isScienceBook;
// Book status enum (string enum)
var BookStatus;
(function (BookStatus) {
    BookStatus["AVAILABLE"] = "AVAILABLE";
    BookStatus["LOANED"] = "LOANED";
    BookStatus["RESERVED"] = "RESERVED";
})(BookStatus || (exports.BookStatus = BookStatus = {}));
// Type guard
function isScienceBook(book) {
    return book.genre === 'science';
}
