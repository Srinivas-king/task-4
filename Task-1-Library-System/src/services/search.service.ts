// TODO: Implement logic here
import { Book } from '../types/book.types';

// Generic search function
export function searchBooks<T extends Book>(
  books: T[],
  predicate: (book: T) => boolean
): T[] {
  return books.filter(predicate);
}

// Async search with delay
export async function searchBooksAsync<T extends Book>(
  books: T[],
  predicate: (book: T) => boolean,
  delay = 500
): Promise<T[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(searchBooks(books, predicate));
    }, delay);
  });
}
