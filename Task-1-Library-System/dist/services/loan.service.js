"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoanService = void 0;
// TODO: Implement logic here
const book_types_1 = require("../types/book.types");
class LoanService {
    constructor() {
        this.loans = [];
    }
    async reserveBook(book) {
        if (book.status !== book_types_1.BookStatus.AVAILABLE) {
            throw new Error('Book not available');
        }
        book.status = book_types_1.BookStatus.RESERVED;
    }
    async checkoutBook(book, userId) {
        if (book.status !== book_types_1.BookStatus.RESERVED) {
            throw new Error('Book must be reserved first');
        }
        const loan = {
            id: crypto.randomUUID(),
            bookId: book.id,
            userId,
            loanDate: new Date(),
        };
        book.status = book_types_1.BookStatus.LOANED;
        this.loans.push(loan);
        return loan;
    }
    async processLoan(book, userId) {
        try {
            await this.reserveBook(book);
            const loan = await this.checkoutBook(book, userId);
            console.log('Loan successful:', loan);
        }
        catch (error) {
            console.error('Loan failed:', error);
        }
        finally {
            console.log('Loan process finished');
        }
    }
}
exports.LoanService = LoanService;
