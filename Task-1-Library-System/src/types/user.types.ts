export type MembershipLevel = 'basic' | 'premium' | 'student' | 'senior';

// User roles (numeric enum)
export enum UserRole {
  USER,
  ADMIN,
}

// Base user
interface BaseUser {
  id: string;
  name: string;
  email: string;
}

// Intersection type
export type User = BaseUser & {
  membership: MembershipLevel;
  role: UserRole;
};

// Loan record
export interface LoanRecord {
  id: string;
  bookId: string;
  userId: string;
  loanDate: Date;
  returnDate?: Date;
}

// Utility types
export type CreateUserDTO = Pick<User, 'name' | 'email' | 'membership'>;
export type UpdateUserDTO = Partial<Omit<User, 'id'>>;
export type ReadonlyUser = Readonly<User>;
