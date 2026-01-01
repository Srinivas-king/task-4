import { BookStatus, Book } from './types/book.types';
import { Repository } from './core/repository';
import { LoanService } from './services/loan.service';
import { searchBooksAsync } from './services/search.service';
import { TypedStorage } from './storage/library.storage';

// Sample book
const book: Book = {
  id: '1',
  title: 'TypeScript Deep Dive',
  isbn: '123-456',
  publishedYear: 2023,
  genre: 'science',
  authors: ['Basarat'],
  edition: 2,
  status: BookStatus.AVAILABLE,
};

// Repository
const bookRepo = new Repository<Book>();
bookRepo.add(book);

// Async search
searchBooksAsync([...bookRepo.getAll()], b =>
  b.title.includes('TypeScript')
).then(result => console.log('Search result:', result));


// Loan
const loanService = new LoanService();
loanService.processLoan(book, 'user-1');

const storage = new TypedStorage<Book[]>('books');
storage.save([...bookRepo.getAll()], 60000);

console.log('Stored books:', storage.load());

