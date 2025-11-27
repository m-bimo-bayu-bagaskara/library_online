import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    Eye,
    Calendar,
    User,
    Book,
    Clock,
    FileText,
    AlertCircle,
} from "lucide-react";
import { useState, useMemo } from "react";
import { BookLoan, PageProps } from "@/types";
import ApplicationDetailModal from "./Partials/ApplicationDetailModal";
import { LoanApplicationsIndexProps } from "./types";

export default function LoanApplicationsIndex({
    bookLoans,
}: LoanApplicationsIndexProps) {
    const { props } = usePage<PageProps>();
    const { auth } = props;
    const user = auth.user;
    const isAdmin = user.role === "admin";

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedLoan, setSelectedLoan] = useState<BookLoan | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const breadcrumbs = [
        { label: "Management", href: "/dashboard" },
        { label: "Loan Applications", active: true },
    ];

    const filteredLoans = useMemo(() => {
        if (!searchQuery) return bookLoans;

        return bookLoans.filter(
            (loan) =>
                loan.customer?.name
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                loan.id.toString().includes(searchQuery)
        );
    }, [bookLoans, searchQuery]);

    const handleViewDetails = (loan: BookLoan) => {
        setSelectedLoan(loan);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedLoan(null), 300);
    };

    return (
        <AuthenticatedLayout breadcrumbs={breadcrumbs}>
            <Head title="Loan Applications" />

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
                                ? "Pending Loan Applications"
                                : "My Pending Applications"}
                        </h1>
                        <p className="mt-1 text-sm text-gray-600">
                            {isAdmin
                                ? "Review and process pending book loan requests"
                                : "Track your pending book loan applications"}
                        </p>
                    </div>
                </motion.div>

                {/* Stats Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                >
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">
                                    Total Applications
                                </p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">
                                    {bookLoans.length}
                                </p>
                            </div>
                            <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                <FileText className="h-6 w-6 text-yellow-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">
                                    Total Books Requested
                                </p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">
                                    {bookLoans.reduce(
                                        (sum, loan) =>
                                            sum +
                                            (loan.bookLoanItems?.length || 0),
                                        0
                                    )}
                                </p>
                            </div>
                            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Book className="h-6 w-6 text-blue-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">
                                    Awaiting Review
                                </p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">
                                    {bookLoans.length}
                                </p>
                            </div>
                            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <Clock className="h-6 w-6 text-orange-600" />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
                >
                    <div className="flex gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={
                                    isAdmin
                                        ? "Search by customer name or application ID..."
                                        : "Search by application ID..."
                                }
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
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
                                        Application ID
                                    </th>
                                    {isAdmin && (
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Customer
                                        </th>
                                    )}
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Books Requested
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Requested Date
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Due Date
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredLoans.map((loan, index) => (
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
                                            <div className="text-xs text-gray-500 mt-1 flex items-center">
                                                <Clock className="h-3 w-3 mr-1" />
                                                {new Date(
                                                    loan.created_at ?? ""
                                                ).toLocaleTimeString("en-US", {
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                })}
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
                                                                ?.email || "-"}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        )}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <Book className="h-4 w-4 mr-2 text-blue-500" />
                                                <span className="text-sm font-medium text-gray-900">
                                                    {loan.bookLoanItems
                                                        ?.length || 0}
                                                </span>
                                                <span className="text-sm text-gray-500 ml-1">
                                                    book(s)
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center text-sm text-gray-500">
                                                <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                                                {new Date(
                                                    loan.loaned_at
                                                ).toLocaleDateString("en-US", {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric",
                                                })}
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
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <button
                                                onClick={() =>
                                                    handleViewDetails(loan)
                                                }
                                                className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                                            >
                                                <Eye className="h-4 w-4 mr-1" />
                                                View Details
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Empty State */}
                    {filteredLoans.length === 0 && (
                        <div className="text-center py-12">
                            <AlertCircle className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">
                                {searchQuery
                                    ? "No applications found"
                                    : "No pending applications"}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {searchQuery
                                    ? "Try adjusting your search criteria"
                                    : isAdmin
                                    ? "All loan applications have been processed"
                                    : "You don't have any pending loan applications"}
                            </p>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && selectedLoan && (
                    <ApplicationDetailModal
                        loan={selectedLoan}
                        isOpen={isModalOpen}
                        onClose={handleCloseModal}
                        isAdmin={isAdmin}
                    />
                )}
            </AnimatePresence>
        </AuthenticatedLayout>
    );
}
