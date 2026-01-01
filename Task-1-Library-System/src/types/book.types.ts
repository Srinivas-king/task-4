// TODO: Implement logic here
// Book genres
export type BookGenre =
  | 'fiction'
  | 'non-fiction'
  | 'science'
  | 'history'
  | 'biography';

// Book status enum (string enum)
export enum BookStatus {
  AVAILABLE = 'AVAILABLE',
  LOANED = 'LOANED',
  RESERVED = 'RESERVED',
}

// Base book interface
export interface BaseBook {
  id: string;
  title: string;
  isbn: string;
  publishedYear: number;
  status: BookStatus;
}

// Discriminated union for books
export type Book =
  | (BaseBook & {
      genre: 'fiction';
      author: string;
      series?: string;
    })
  | (BaseBook & {
      genre: 'science';
      authors: string[];
      edition: number;
    })
  | (BaseBook & {
      genre: 'biography';
      subject: string;
      author: string;
    });

// Type guard
export function isScienceBook(book: Book): book is Extract<Book, { genre: 'science' }> {
  return book.genre === 'science';
}

