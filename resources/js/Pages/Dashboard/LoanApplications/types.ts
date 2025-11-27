import { BookLoan } from "@/types";

export interface LoanApplicationsIndexProps {
    bookLoans: BookLoan[];
}

export interface ApplicationDetailModalProps {
    loan: BookLoan;
    isOpen: boolean;
    onClose: () => void;
    isAdmin: boolean;
}
