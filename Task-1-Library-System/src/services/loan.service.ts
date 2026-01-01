// TODO: Implement logic here
import { BookStatus, Book } from '../types/book.types';
import { LoanRecord } from '../types/user.types';

export class LoanService {
  private loans: LoanRecord[] = [];

  async reserveBook(book: Book): Promise<void> {
    if (book.status !== BookStatus.AVAILABLE) {
      throw new Error('Book not available');
    }
    book.status = BookStatus.RESERVED;
  }

  async checkoutBook(book: Book, userId: string): Promise<LoanRecord> {
    if (book.status !== BookStatus.RESERVED) {
      throw new Error('Book must be reserved first');
    }

    const loan: LoanRecord = {
      id: crypto.randomUUID(),
      bookId: book.id,
      userId,
      loanDate: new Date(),
    };

    book.status = BookStatus.LOANED;
    this.loans.push(loan);
    return loan;
  }

  async processLoan(book: Book, userId: string): Promise<void> {
    try {
      await this.reserveBook(book);
      const loan = await this.checkoutBook(book, userId);
      console.log('Loan successful:', loan);
    } catch (error) {
      console.error('Loan failed:', error);
    } finally {
      console.log('Loan process finished');
    }
  }
}
