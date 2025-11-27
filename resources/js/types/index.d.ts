export interface User {
    id: number;
    name: string;
    email: string;
    role: "admin" | "customer";
    address?: string;
    phone?: string;
    avatar?: string;
    booksLoaned?: BookLoan[];
    managedLoans?: BookLoan[];
    created_at?: string;
    updated_at?: string;
    email_verified_at?: string;
}

export interface Book {
    id: number;
    title: string;
    author?: string;
    isbn?: string;
    published_date?: string;
    bookLoanItems?: BookLoanItem[];
    created_at?: string;
    updated_at?: string;
}

export interface BookLoan {
    id: number;
    customer_id: number;
    admin_id: number;
    loaned_at: string;
    pickup_at?: string;
    due_date: string;
    return_date?: string;
    status:
        | "pending"
        | "approved"
        | "rejected"
        | "on_loan"
        | "returned"
        | "overdue";
    customer: User;
    admin: User;
    bookLoanItems: BookLoanItem[];
    created_at?: string;
    updated_at?: string;
}

export interface BookLoanItem {
    id: number;
    book_loan_id: number;
    book_id: number;
    quantity: number;
    book: Book;
    bookLoan: BookLoan;
    created_at?: string;
    updated_at?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>
> = T & {
    auth: {
        user: User;
    };
};
