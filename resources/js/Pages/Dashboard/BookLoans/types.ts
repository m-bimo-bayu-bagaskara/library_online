import { Book, BookLoan, BookLoanItem, User } from "@/types";

export interface BookLoansIndexProps {
    bookLoans: BookLoan[];
}

export interface BookLoansCreateProps {
    books: Book[];
}

export interface BookLoanEditProps {
    bookLoan: BookLoan;
    bookLoanItems: BookLoanItem[];
    books: Book[];
    isAdmin: boolean;
}

export interface BookLoanShowPageProps {
    bookLoan: BookLoan;
    bookLoanItems: BookLoanItem[];
}

export interface BookLoansApplicationsProps {
    bookLoans: BookLoan[];
}
