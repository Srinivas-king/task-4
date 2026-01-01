"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const book_types_1 = require("./types/book.types");
const repository_1 = require("./core/repository");
const loan_service_1 = require("./services/loan.service");
const search_service_1 = require("./services/search.service");
const library_storage_1 = require("./storage/library.storage");
// Sample book
const book = {
    id: '1',
    title: 'TypeScript Deep Dive',
    isbn: '123-456',
    publishedYear: 2023,
    genre: 'science',
    authors: ['Basarat'],
    edition: 2,
    status: book_types_1.BookStatus.AVAILABLE,
};
// Repository
const bookRepo = new repository_1.Repository();
bookRepo.add(book);
// Async search
(0, search_service_1.searchBooksAsync)([...bookRepo.getAll()], b => b.title.includes('TypeScript')).then(result => console.log('Search result:', result));
// Loan
const loanService = new loan_service_1.LoanService();
loanService.processLoan(book, 'user-1');
const storage = new library_storage_1.TypedStorage('books');
storage.save([...bookRepo.getAll()], 60000);
console.log('Stored books:', storage.load());
