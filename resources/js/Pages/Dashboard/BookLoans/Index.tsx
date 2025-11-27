import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import { motion } from "framer-motion";
import {
    Plus,
    Search,
    Eye,
    Calendar,
    ChevronLeft,
    ChevronRight,
    User,
    Book,
    Clock,
    AlertCircle,
    CheckCircle,
    XCircle,
    Edit,
    PackageOpen,
} from "lucide-react";
import { useState, useMemo } from "react";
import { BookLoansIndexProps } from "./types";
import { PageProps } from "@/types";

export default function BookLoansIndex({ bookLoans }: BookLoansIndexProps) {
    const { props } = usePage<PageProps>();
    const { auth } = props;
    const user = auth.user;
    const isAdmin = user.role === "admin";

    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [statusFilter, setStatusFilter] = useState<string>("all");

    const breadcrumbs = [
        { label: "Management", href: "/dashboard" },
        { label: isAdmin ? "Book Loans" : "My Loans", active: true },
    ];

    const filteredLoans = useMemo(() => {
        let filtered = bookLoans;

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(
                (loan) =>
                    loan.customer?.name
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                    loan.status
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                    loan.id.toString().includes(searchQuery)
            );
        }

        // Filter by status
        if (statusFilter !== "all") {
            filtered = filtered.filter((loan) => loan.status === statusFilter);
        }

        return filtered;
    }, [bookLoans, searchQuery, statusFilter]);

    const totalPages = Math.ceil(filteredLoans.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentLoans = filteredLoans.slice(startIndex, endIndex);

    const handleSearch = (value: string) => {
        setSearchQuery(value);
        setCurrentPage(1);
    };

    const goToPage = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "returned":
                return "bg-green-100 text-green-800 border-green-200";
            case "on_loan":
                return "bg-blue-100 text-blue-800 border-blue-200";
            case "overdue":
                return "bg-red-100 text-red-800 border-red-200";
            case "pending":
                return "bg-yellow-100 text-yellow-800 border-yellow-200";
            case "rejected":
                return "bg-gray-100 text-gray-800 border-gray-200";
            default:
                return "bg-gray-100 text-gray-800 border-gray-200";
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "returned":
                return <CheckCircle className="w-3 h-3 mr-1" />;
            case "overdue":
                return <AlertCircle className="w-3 h-3 mr-1" />;
            case "rejected":
                return <XCircle className="w-3 h-3 mr-1" />;
            default:
                return <Clock className="w-3 h-3 mr-1" />;
        }
    };

    // Count by status
    const statusCounts = useMemo(() => {
        return {
            all: bookLoans.length,
            pending: bookLoans.filter((loan) => loan.status === "pending")
                .length,
            on_loan: bookLoans.filter((loan) => loan.status === "on_loan")
                .length,
            overdue: bookLoans.filter((loan) => loan.status === "overdue")
                .length,
            returned: bookLoans.filter((loan) => loan.status === "returned")
                .length,
            rejected: bookLoans.filter((loan) => loan.status === "rejected")
                .length,
        };
    }, [bookLoans]);

    return (
        <AuthenticatedLayout breadcrumbs={breadcrumbs}>
            <Head title={isAdmin ? "Book Loans" : "My Loans"} />

            <div className="space-y-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            {isAdmin
                                ? "Book Loans Management"
                                : "My Book Loans"}
                        </h1>
                        <p className="mt-1 text-sm text-gray-600">
                            {isAdmin
                                ? "View and track all book lending activities"
                                : "Track your book borrowing history and current loans"}
                        </p>
                    </div>
                    {!isAdmin && (
                        <Link
                            href={route("book-loans.create")}
                            className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                        >
                            <Plus className="h-5 w-5 mr-2" />
                            Ajukan Pinjaman Baru
                        </Link>
                    )}
                </motion.div>

                {/* Stats Cards */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
                >
                    <button
                        onClick={() => {
                            setStatusFilter("all");
                            setCurrentPage(1);
                        }}
                        className={`bg-white rounded-lg shadow-sm border-2 p-4 transition-all ${
                            statusFilter === "all"
                                ? "border-blue-500 ring-2 ring-blue-200"
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-gray-600">
                                    All Loans
                                </p>
                                <p className="text-xl font-bold text-gray-900 mt-1">
                                    {statusCounts.all}
                                </p>
                            </div>
                            <PackageOpen className="h-8 w-8 text-gray-400" />
                        </div>
                    </button>

                    <button
                        onClick={() => {
                            setStatusFilter("pending");
                            setCurrentPage(1);
                        }}
                        className={`bg-white rounded-lg shadow-sm border-2 p-4 transition-all ${
                            statusFilter === "pending"
                                ? "border-yellow-500 ring-2 ring-yellow-200"
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-gray-600">
                                    Pending
                                </p>
                                <p className="text-xl font-bold text-yellow-600 mt-1">
                                    {statusCounts.pending}
                                </p>
                            </div>
                            <Clock className="h-8 w-8 text-yellow-400" />
                        </div>
                    </button>

                    <button
                        onClick={() => {
                            setStatusFilter("on_loan");
                            setCurrentPage(1);
                        }}
                        className={`bg-white rounded-lg shadow-sm border-2 p-4 transition-all ${
                            statusFilter === "on_loan"
                                ? "border-blue-500 ring-2 ring-blue-200"
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-gray-600">
                                    On Loan
                                </p>
                                <p className="text-xl font-bold text-blue-600 mt-1">
                                    {statusCounts.on_loan}
                                </p>
                            </div>
                            <Book className="h-8 w-8 text-blue-400" />
                        </div>
                    </button>

                    <button
                        onClick={() => {
                            setStatusFilter("overdue");
                            setCurrentPage(1);
                        }}
                        className={`bg-white rounded-lg shadow-sm border-2 p-4 transition-all ${
                            statusFilter === "overdue"
                                ? "border-red-500 ring-2 ring-red-200"
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-gray-600">
                                    Overdue
                                </p>
                                <p className="text-xl font-bold text-red-600 mt-1">
                                    {statusCounts.overdue}
                                </p>
                            </div>
                            <AlertCircle className="h-8 w-8 text-red-400" />
                        </div>
                    </button>

                    <button
                        onClick={() => {
                            setStatusFilter("returned");
                            setCurrentPage(1);
                        }}
                        className={`bg-white rounded-lg shadow-sm border-2 p-4 transition-all ${
                            statusFilter === "returned"
                                ? "border-green-500 ring-2 ring-green-200"
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-gray-600">
                                    Returned
                                </p>
                                <p className="text-xl font-bold text-green-600 mt-1">
                                    {statusCounts.returned}
                                </p>
                            </div>
                            <CheckCircle className="h-8 w-8 text-green-400" />
                        </div>
                    </button>

                    <button
                        onClick={() => {
                            setStatusFilter("rejected");
                            setCurrentPage(1);
                        }}
                        className={`bg-white rounded-lg shadow-sm border-2 p-4 transition-all ${
                            statusFilter === "rejected"
                                ? "border-gray-500 ring-2 ring-gray-200"
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-gray-600">
                                    Rejected
                                </p>
                                <p className="text-xl font-bold text-gray-600 mt-1">
                                    {statusCounts.rejected}
                                </p>
                            </div>
                            <XCircle className="h-8 w-8 text-gray-400" />
                        </div>
                    </button>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
                >
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => handleSearch(e.target.value)}
                                placeholder={
                                    isAdmin
                                        ? "Search by customer name, status, or loan ID..."
                                        : "Search by status or loan ID..."
                                }
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        {statusFilter !== "all" && (
                            <button
                                onClick={() => {
                                    setStatusFilter("all");
                                    setCurrentPage(1);
                                }}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                Clear Filter
                            </button>
                        )}
                    </div>
                    {searchQuery && (
                        <p className="mt-2 text-sm text-gray-600">
                            Found {filteredLoans.length} result(s)
                        </p>
                    )}
                </motion.div>

                {/* Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
                >
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Loan ID
                                    </th>
                                    {isAdmin && (
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Customer
                                        </th>
                                    )}
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Books
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Loaned Date
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Due Date
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {currentLoans.map((loan, index) => {
                                    const canEdit =
                                        !isAdmin && loan.status === "pending";

                                    return (
                                        <motion.tr
                                            key={loan.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="hover:bg-gray-50 transition-colors"
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">
                                                    #LOAN-
                                                    {loan.id
                                                        .toString()
                                                        .padStart(4, "0")}
                                                </div>
                                                <div className="text-xs text-gray-500 mt-1">
                                                    Created on{" "}
                                                    {new Date(
                                                        loan.created_at ?? ""
                                                    ).toLocaleDateString()}
                                                </div>
                                            </td>
                                            {isAdmin && (
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center overflow-hidden">
                                                            {loan.customer
                                                                ?.avatar ? (
                                                                <img
                                                                    src={
                                                                        loan
                                                                            .customer
                                                                            .avatar
                                                                    }
                                                                    alt={
                                                                        loan
                                                                            .customer
                                                                            .name
                                                                    }
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <User className="h-4 w-4 text-white" />
                                                            )}
                                                        </div>
                                                        <div className="ml-3">
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {loan.customer
                                                                    ?.name ||
                                                                    "Unknown"}
                                                            </div>
                                                            <div className="text-xs text-gray-500">
                                                                {loan.customer
                                                                    ?.email ||
                                                                    "-"}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                            )}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center text-sm text-gray-900">
                                                    <Book className="h-4 w-4 mr-2 text-gray-400" />
                                                    <span className="font-medium">
                                                        {loan.bookLoanItems
                                                            ?.length || 0}
                                                    </span>
                                                    <span className="text-gray-500 ml-1">
                                                        item(s)
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center text-sm text-gray-500">
                                                    <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                                                    {new Date(
                                                        loan.loaned_at
                                                    ).toLocaleDateString(
                                                        "en-US",
                                                        {
                                                            day: "numeric",
                                                            month: "short",
                                                            year: "numeric",
                                                        }
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center text-sm text-gray-500">
                                                    <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                                                    {loan.due_date
                                                        ? new Date(
                                                              loan.due_date
                                                          ).toLocaleDateString(
                                                              "en-US",
                                                              {
                                                                  day: "numeric",
                                                                  month: "short",
                                                                  year: "numeric",
                                                              }
                                                          )
                                                        : "-"}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span
                                                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${getStatusColor(
                                                        loan.status
                                                    )}`}
                                                >
                                                    {getStatusIcon(loan.status)}
                                                    {loan.status.replace(
                                                        "_",
                                                        " "
                                                    )}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div className="flex items-center justify-end space-x-2">
                                                    <Link
                                                        href={route(
                                                            "book-loans.show",
                                                            loan.id
                                                        )}
                                                        className="text-blue-600 hover:text-blue-900 p-2 hover:bg-blue-50 rounded-lg transition-colors"
                                                        title="View Details"
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                    {!isAdmin && (
                                                        <Link
                                                            href={route(
                                                                "book-loans.edit",
                                                                loan.id
                                                            )}
                                                            className={`p-2 rounded-lg transition-colors ${
                                                                canEdit
                                                                    ? "text-yellow-600 hover:text-yellow-900 hover:bg-yellow-50"
                                                                    : "text-gray-300 cursor-not-allowed"
                                                            }`}
                                                            title={
                                                                canEdit
                                                                    ? "Edit Loan"
                                                                    : "Cannot edit - Status is not pending"
                                                            }
                                                            disabled={!canEdit}
                                                        >
                                                            <Edit className="h-4 w-4" />
                                                        </Link>
                                                    )}
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Empty State */}
                    {currentLoans.length === 0 && (
                        <div className="text-center py-12">
                            <PackageOpen className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">
                                {searchQuery || statusFilter !== "all"
                                    ? "No loans found"
                                    : isAdmin
                                    ? "No book loans recorded"
                                    : "You haven't borrowed any books yet"}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {searchQuery || statusFilter !== "all"
                                    ? "Try adjusting your search or filter"
                                    : isAdmin
                                    ? "Loan records will appear here once customers borrow books"
                                    : "Start borrowing books to see your loan history here"}
                            </p>
                            {!isAdmin &&
                                !searchQuery &&
                                statusFilter === "all" && (
                                    <div className="mt-6">
                                        <Link
                                            href={route("book-loans.create")}
                                            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                                        >
                                            <Plus className="h-5 w-5 mr-2" />
                                            Ajukan Pinjaman
                                        </Link>
                                    </div>
                                )}
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
                            <div className="flex items-center justify-between">
                                <div className="flex-1 flex justify-between sm:hidden">
                                    <button
                                        onClick={() =>
                                            goToPage(currentPage - 1)
                                        }
                                        disabled={currentPage === 1}
                                        className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 ${
                                            currentPage === 1
                                                ? "opacity-50 cursor-not-allowed"
                                                : ""
                                        }`}
                                    >
                                        <ChevronLeft className="h-4 w-4 mr-1" />
                                        Previous
                                    </button>
                                    <button
                                        onClick={() =>
                                            goToPage(currentPage + 1)
                                        }
                                        disabled={currentPage === totalPages}
                                        className={`ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 ${
                                            currentPage === totalPages
                                                ? "opacity-50 cursor-not-allowed"
                                                : ""
                                        }`}
                                    >
                                        Next
                                        <ChevronRight className="h-4 w-4 ml-1" />
                                    </button>
                                </div>
                                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                    <div>
                                        <p className="text-sm text-gray-700">
                                            Showing{" "}
                                            <span className="font-medium">
                                                {startIndex + 1}
                                            </span>{" "}
                                            to{" "}
                                            <span className="font-medium">
                                                {Math.min(
                                                    endIndex,
                                                    filteredLoans.length
                                                )}
                                            </span>{" "}
                                            of{" "}
                                            <span className="font-medium">
                                                {filteredLoans.length}
                                            </span>{" "}
                                            results
                                        </p>
                                    </div>
                                    <div>
                                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                                            <button
                                                onClick={() =>
                                                    goToPage(currentPage - 1)
                                                }
                                                disabled={currentPage === 1}
                                                className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                <ChevronLeft className="h-5 w-5" />
                                            </button>
                                            {Array.from(
                                                { length: totalPages },
                                                (_, i) => i + 1
                                            ).map((page) => (
                                                <button
                                                    key={page}
                                                    onClick={() =>
                                                        goToPage(page)
                                                    }
                                                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                                        page === currentPage
                                                            ? "z-10 bg-blue-50 border-blue-500 text-blue-600"
                                                            : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
                                                    }`}
                                                >
                                                    {page}
                                                </button>
                                            ))}
                                            <button
                                                onClick={() =>
                                                    goToPage(currentPage + 1)
                                                }
                                                disabled={
                                                    currentPage === totalPages
                                                }
                                                className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                <ChevronRight className="h-5 w-5" />
                                            </button>
                                        </nav>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </AuthenticatedLayout>
    );
}
