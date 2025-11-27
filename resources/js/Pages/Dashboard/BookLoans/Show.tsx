import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import {
    User,
    Calendar,
    Book as BookIcon,
    ArrowLeft,
    Edit,
    Clock,
    CheckCircle,
    AlertCircle,
    Mail,
    Phone,
    MapPin,
    ShieldCheck,
    Package,
    CalendarClock,
} from "lucide-react";
import { BookLoanShowPageProps } from "./types";

export default function BookLoansShow({
    bookLoan,
    bookLoanItems,
}: BookLoanShowPageProps) {
    const breadcrumbs = [
        { label: "Management", href: "/dashboard" },
        { label: "Book Loans", href: "/dashboard/book-loans" },
        { label: `Loan #${bookLoan.id}`, active: true },
    ];

    const getStatusConfig = (status: string) => {
        switch (status) {
            case "returned":
                return {
                    color: "bg-green-100 text-green-800 border-green-200",
                    icon: <CheckCircle className="w-5 h-5" />,
                    label: "Returned",
                };
            case "on_loan":
                return {
                    color: "bg-blue-100 text-blue-800 border-blue-200",
                    icon: <Clock className="w-5 h-5" />,
                    label: "On Loan",
                };
            case "overdue":
                return {
                    color: "bg-red-100 text-red-800 border-red-200",
                    icon: <AlertCircle className="w-5 h-5" />,
                    label: "Overdue",
                };
            case "pending":
                return {
                    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
                    icon: <Clock className="w-5 h-5" />,
                    label: "Pending",
                };
            default:
                return {
                    color: "bg-gray-100 text-gray-800 border-gray-200",
                    icon: <Clock className="w-5 h-5" />,
                    label: status,
                };
        }
    };

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const statusConfig = getStatusConfig(bookLoan.status);

    // Calculate days remaining or overdue
    const calculateDaysRemaining = () => {
        if (!bookLoan.due_date || bookLoan.status === "returned") return null;

        const dueDate = new Date(bookLoan.due_date);
        const today = new Date();
        const diffTime = dueDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        return diffDays;
    };

    const daysRemaining = calculateDaysRemaining();

    return (
        <AuthenticatedLayout breadcrumbs={breadcrumbs}>
            <Head title={`Loan #${bookLoan.id}`} />

            <div className="space-y-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                    <div className="flex items-center gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Loan #LOAN-
                                {bookLoan.id.toString().padStart(4, "0")}
                            </h1>
                            <p className="text-sm text-gray-500 mt-1">
                                Created on{" "}
                                {formatDate(bookLoan.created_at ?? "")}
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Status Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`flex items-center justify-between p-6 rounded-lg border-2 ${statusConfig.color}`}
                >
                    <div className="flex items-center">
                        {statusConfig.icon}
                        <div className="ml-3">
                            <p className="font-semibold text-lg">
                                Status: {statusConfig.label}
                            </p>
                            {bookLoan.status === "overdue" && daysRemaining && (
                                <p className="text-sm mt-1">
                                    Overdue by {Math.abs(daysRemaining)} day(s)
                                </p>
                            )}
                            {bookLoan.status === "on_loan" &&
                                daysRemaining &&
                                daysRemaining > 0 && (
                                    <p className="text-sm mt-1">
                                        {daysRemaining} day(s) remaining
                                    </p>
                                )}
                        </div>
                    </div>
                </motion.div>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Book Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        {/* Borrowed Books Card */}
                        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                                        <BookIcon className="w-5 h-5 mr-2 text-blue-600" />
                                        Borrowed Books
                                    </h3>
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                                        <Package className="w-4 h-4 mr-1" />
                                        {bookLoanItems?.length || 0} Item(s)
                                    </span>
                                </div>
                            </div>

                            {bookLoanItems && bookLoanItems.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Book Details
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Author
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    ISBN
                                                </th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Quantity
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {bookLoanItems.map(
                                                (item, index) => (
                                                    <motion.tr
                                                        key={item.id}
                                                        initial={{
                                                            opacity: 0,
                                                            x: -20,
                                                        }}
                                                        animate={{
                                                            opacity: 1,
                                                            x: 0,
                                                        }}
                                                        transition={{
                                                            delay: index * 0.1,
                                                        }}
                                                        className="hover:bg-gray-50 transition-colors"
                                                    >
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center">
                                                                <div className="h-10 w-10 flex-shrink-0 bg-blue-100 rounded-lg flex items-center justify-center">
                                                                    <BookIcon className="h-5 w-5 text-blue-600" />
                                                                </div>
                                                                <div className="ml-4">
                                                                    <div className="text-sm font-medium text-gray-900">
                                                                        {item
                                                                            .book
                                                                            ?.title ||
                                                                            "Unknown Title"}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="flex items-center text-sm text-gray-900">
                                                                <User className="h-4 w-4 mr-2 text-gray-400" />
                                                                {item.book
                                                                    ?.author ||
                                                                    "Unknown"}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                            {item.book?.isbn ||
                                                                "-"}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                                {item.quantity}
                                                            </span>
                                                        </td>
                                                    </motion.tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <BookIcon className="mx-auto h-12 w-12 text-gray-400" />
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">
                                        No books
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        No books in this loan
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Right Column - Customer & Timeline */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-6"
                    >
                        {/* Customer Card */}
                        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                            <div className="px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600">
                                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                                    Customer Information
                                </h3>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center mb-4">
                                    <div className="h-14 w-14 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center overflow-hidden ring-4 ring-blue-50">
                                        {bookLoan.customer?.avatar ? (
                                            <img
                                                src={bookLoan.customer.avatar}
                                                alt={bookLoan.customer.name}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <User className="h-7 w-7 text-white" />
                                        )}
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="text-lg font-semibold text-gray-900">
                                            {bookLoan.customer?.name ||
                                                "Unknown Customer"}
                                        </h4>
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                                            {bookLoan.customer?.role ||
                                                "customer"}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                        <Mail className="w-4 h-4 text-gray-400 mr-3 flex-shrink-0" />
                                        <span className="text-sm text-gray-700">
                                            {bookLoan.customer?.email || "-"}
                                        </span>
                                    </div>
                                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                        <Phone className="w-4 h-4 text-gray-400 mr-3 flex-shrink-0" />
                                        <span className="text-sm text-gray-700">
                                            {bookLoan.customer?.phone ||
                                                "No phone provided"}
                                        </span>
                                    </div>
                                    <div className="flex items-start p-3 bg-gray-50 rounded-lg">
                                        <MapPin className="w-4 h-4 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                                        <span className="text-sm text-gray-700 flex-1">
                                            {bookLoan.customer?.address ||
                                                "No address provided"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Timeline Card */}
                        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                            <div className="px-6 py-4 bg-gradient-to-r from-purple-500 to-purple-600">
                                <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center">
                                    <CalendarClock className="w-4 h-4 mr-2" />
                                    Loan Timeline
                                </h3>
                            </div>
                            <div className="p-6">
                                <div className="relative space-y-6">
                                    {/* Loaned Date */}
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                            <Calendar className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <div className="ml-4 flex-1">
                                            <p className="text-sm font-semibold text-gray-900">
                                                Loaned Date
                                            </p>
                                            <p className="text-sm text-gray-600 mt-1">
                                                {formatDate(bookLoan.loaned_at)}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Due Date */}
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                                            <AlertCircle className="h-5 w-5 text-yellow-600" />
                                        </div>
                                        <div className="ml-4 flex-1">
                                            <p className="text-sm font-semibold text-gray-900">
                                                Due Date
                                            </p>
                                            <p className="text-sm text-gray-600 mt-1">
                                                {formatDate(bookLoan.due_date)}
                                            </p>
                                            {daysRemaining !== null &&
                                                bookLoan.status !==
                                                    "returned" && (
                                                    <p
                                                        className={`text-xs mt-1 font-medium ${
                                                            daysRemaining > 0
                                                                ? "text-green-600"
                                                                : "text-red-600"
                                                        }`}
                                                    >
                                                        {daysRemaining > 0
                                                            ? `${daysRemaining} day(s) remaining`
                                                            : `Overdue by ${Math.abs(
                                                                  daysRemaining
                                                              )} day(s)`}
                                                    </p>
                                                )}
                                        </div>
                                    </div>

                                    {/* Return Date */}
                                    {bookLoan.return_date ? (
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                                                <CheckCircle className="h-5 w-5 text-green-600" />
                                            </div>
                                            <div className="ml-4 flex-1">
                                                <p className="text-sm font-semibold text-gray-900">
                                                    Returned On
                                                </p>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    {formatDate(
                                                        bookLoan.return_date
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                                                <Clock className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <div className="ml-4 flex-1">
                                                <p className="text-sm font-semibold text-gray-400">
                                                    Not Returned Yet
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Admin Info */}
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-5 flex items-center shadow-sm">
                            <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center mr-4">
                                <ShieldCheck className="h-5 w-5 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-semibold">
                                    Processed By
                                </p>
                                <p className="text-sm font-semibold text-gray-900 mt-0.5">
                                    {bookLoan.admin?.name || "Belum diproses"}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
