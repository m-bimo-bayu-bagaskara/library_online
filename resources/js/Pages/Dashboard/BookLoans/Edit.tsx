import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { motion } from "framer-motion";
import {
    Save,
    X,
    Calendar,
    Book,
    Plus,
    Trash2,
    AlertCircle,
    CheckCircle2,
    ArrowLeft,
    Clock,
    Package,
} from "lucide-react";
import { FormEventHandler } from "react";
import { BookLoanEditProps } from "./types";

export default function BookLoansEdit({
    bookLoan,
    bookLoanItems,
    books,
    isAdmin,
}: BookLoanEditProps) {
    const initialData = isAdmin
        ? {
              loaned_at: bookLoan.loaned_at.split("T")[0],
              due_date: bookLoan.due_date
                  ? bookLoan.due_date.split("T")[0]
                  : "",
              pickup_at: bookLoan.pickup_at
                  ? bookLoan.pickup_at.split("T")[0]
                  : "",
              return_date: bookLoan.return_date
                  ? bookLoan.return_date.split("T")[0]
                  : "",
              status: bookLoan.status,
          }
        : {
              loaned_at: bookLoan.loaned_at.split("T")[0],
              due_date: bookLoan.due_date
                  ? bookLoan.due_date.split("T")[0]
                  : "",
              books:
                  bookLoanItems?.map((item) => ({
                      id: item.book_id,
                      quantity: item.quantity,
                  })) || [],
          };

    const { data, setData, put, processing, errors, reset } =
        useForm(initialData);

    const breadcrumbs = [
        { label: "Management", href: route("dashboard") },
        { label: "Book Loans", href: route("book-loans.index") },
        { label: `Edit Loan #${bookLoan.id}`, active: true },
    ];

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route("book-loans.update", bookLoan.id));
    };

    const addBookRow = () => {
        if (!isAdmin && "books" in data) {
            setData("books", [
                ...data.books   ,
                { id: books[0]?.id || 0, quantity: 1 },
            ]);
        }
    };

    const removeBookRow = (index: number) => {
        if (!isAdmin && "books" in data) {
            const newBooks = data.books.filter((_, i) => i !== index);
            setData("books", newBooks);
        }
    };

    const updateBookRow = (
        index: number,
        field: "id" | "quantity",
        value: string | number
    ) => {
        if (!isAdmin && "books" in data) {
            const newBooks = [...data.books];
            newBooks[index] = { ...newBooks[index], [field]: value };
            setData("books", newBooks);
        }
    };

    const handleReset = () => {
        if (confirm("Revert changes to original data?")) {
            reset();
        }
    };

    return (
        <AuthenticatedLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Loan #${bookLoan.id}`} />

            <div className="space-y-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between"
                >
                    <div className="flex items-center space-x-4">
                        <Link
                            href={route("book-loans.index")}
                            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {isAdmin
                                    ? "Update Loan Status"
                                    : "Edit Book Loan"}
                            </h1>
                            <p className="mt-1 text-sm text-gray-600">
                                {isAdmin
                                    ? `Update status and dates for Loan #${bookLoan.id}`
                                    : `Update your loan application #${bookLoan.id}`}
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Info Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className={`rounded-lg p-4 border-2 ${
                        isAdmin
                            ? "bg-blue-50 border-blue-200"
                            : "bg-yellow-50 border-yellow-200"
                    }`}
                >
                    <div className="flex items-start">
                        <AlertCircle
                            className={`h-5 w-5 mt-0.5 mr-3 ${
                                isAdmin ? "text-blue-600" : "text-yellow-600"
                            }`}
                        />
                        <div>
                            <h3
                                className={`text-sm font-semibold ${
                                    isAdmin
                                        ? "text-blue-900"
                                        : "text-yellow-900"
                                }`}
                            >
                                {isAdmin
                                    ? "Admin Edit Mode"
                                    : "Customer Edit Mode"}
                            </h3>
                            <p
                                className={`text-sm mt-1 ${
                                    isAdmin
                                        ? "text-blue-700"
                                        : "text-yellow-700"
                                }`}
                            >
                                {isAdmin
                                    ? "You can update loan status, pickup date, and return date. Book items cannot be modified."
                                    : "You can modify the books and dates in your pending loan application."}
                            </p>
                        </div>
                    </div>
                </motion.div>

                <form onSubmit={submit} className="space-y-6">
                    {/* Date & Status Form (Admin & Customer) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
                    >
                        <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
                            <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Calendar className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">
                                    {isAdmin
                                        ? "Loan Status & Dates"
                                        : "Loan Information"}
                                </h2>
                                <p className="text-sm text-gray-600">
                                    {isAdmin
                                        ? "Update loan status and key dates"
                                        : "When do you want to borrow?"}
                                </p>
                            </div>
                        </div>

                        <div
                            className={`grid grid-cols-1 ${
                                isAdmin ? "md:grid-cols-2" : "md:grid-cols-2"
                            } gap-6`}
                        >
                            {/* Loan Date */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Loan Date{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Calendar className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type="date"
                                        value={data.loaned_at}
                                        onChange={(e) =>
                                            setData("loaned_at", e.target.value)
                                        }
                                        disabled={isAdmin}
                                        className={`block w-full pl-10 pr-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                                            isAdmin
                                                ? "bg-gray-50 cursor-not-allowed"
                                                : ""
                                        } ${
                                            errors.loaned_at
                                                ? "border-red-300"
                                                : "border-gray-300"
                                        }`}
                                    />
                                </div>
                                {errors.loaned_at && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.loaned_at}
                                    </p>
                                )}
                            </div>

                            {/* Due Date */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Due Date
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Calendar className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type="date"
                                        value={data.due_date}
                                        onChange={(e) =>
                                            setData("due_date", e.target.value)
                                        }
                                        min={data.loaned_at}
                                        className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                {errors.due_date && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.due_date}
                                    </p>
                                )}
                            </div>

                            {/* Admin Only Fields */}
                            {isAdmin && (
                                <>
                                    {/* Pickup Date */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Pickup Date
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <Package className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type="date"
                                                value={
                                                    "pickup_at" in data
                                                        ? data.pickup_at
                                                        : ""
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        "pickup_at",
                                                        e.target.value
                                                    )
                                                }
                                                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        {errors.pickup_at && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.pickup_at}
                                            </p>
                                        )}
                                    </div>

                                    {/* Return Date */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Return Date
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <CheckCircle2 className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type="date"
                                                value={
                                                    "return_date" in data
                                                        ? data.return_date
                                                        : ""
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        "return_date",
                                                        e.target.value
                                                    )
                                                }
                                                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        {errors.return_date && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.return_date}
                                            </p>
                                        )}
                                    </div>

                                    {/* Status */}
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Status{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <Clock className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <select
                                                value={
                                                    "status" in data
                                                        ? data.status
                                                        : ""
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        "status",
                                                        e.target.value
                                                    )
                                                }
                                                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="on_loan">
                                                    On Loan
                                                </option>
                                                <option value="returned">
                                                    Returned
                                                </option>
                                                <option value="overdue">
                                                    Overdue
                                                </option>
                                            </select>
                                        </div>
                                        {errors.status && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.status}
                                            </p>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </motion.div>

                    {/* Books Section (Customer Only) */}
                    {!isAdmin && "books" in data && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
                        >
                            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                                <div className="flex items-center space-x-3">
                                    <div className="h-10 w-10 bg-amber-100 rounded-lg flex items-center justify-center">
                                        <Book className="h-5 w-5 text-amber-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900">
                                            Books to Loan
                                        </h2>
                                        <p className="text-sm text-gray-600">
                                            Modify books in your application
                                        </p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={addBookRow}
                                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-amber-700 bg-amber-100 hover:bg-amber-200 transition-colors"
                                >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add Book
                                </button>
                            </div>

                            {errors.books &&
                                typeof errors.books === "string" && (
                                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-center text-red-700 text-sm">
                                        <AlertCircle className="h-4 w-4 mr-2" />
                                        {errors.books}
                                    </div>
                                )}

                            <div className="space-y-4">
                                {data.books.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex flex-col md:flex-row gap-4 items-start md:items-center bg-gray-50 p-4 rounded-lg border border-gray-200"
                                    >
                                        <div className="flex-1 w-full">
                                            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">
                                                Book Title
                                            </label>
                                            <select
                                                value={item.id}
                                                onChange={(e) =>
                                                    updateBookRow(
                                                        index,
                                                        "id",
                                                        parseInt(e.target.value)
                                                    )
                                                }
                                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
                                            >
                                                <option value="">
                                                    -- Select a Book --
                                                </option>
                                                {books.map((b) => (
                                                    <option
                                                        key={b.id}
                                                        value={b.id}
                                                    >
                                                        {b.title}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="w-full md:w-32">
                                            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">
                                                Quantity
                                            </label>
                                            <input
                                                type="number"
                                                min="1"
                                                value={item.quantity}
                                                onChange={(e) =>
                                                    updateBookRow(
                                                        index,
                                                        "quantity",
                                                        parseInt(e.target.value)
                                                    )
                                                }
                                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
                                            />
                                        </div>

                                        <div className="pt-5">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeBookRow(index)
                                                }
                                                disabled={
                                                    data.books.length === 1
                                                }
                                                className={`p-2 rounded-md transition-colors ${
                                                    data.books.length === 1
                                                        ? "text-gray-300 cursor-not-allowed"
                                                        : "text-red-500 hover:bg-red-100 hover:text-red-700"
                                                }`}
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Books Display (Admin Only - Read Only) */}
                    {isAdmin && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-gray-50 rounded-lg border-2 border-gray-200 p-6"
                        >
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="h-10 w-10 bg-gray-200 rounded-lg flex items-center justify-center">
                                    <Book className="h-5 w-5 text-gray-600" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900">
                                        Borrowed Books
                                    </h2>
                                    <p className="text-sm text-gray-600">
                                        Books in this loan (read-only)
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                {bookLoan.bookLoanItems?.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between bg-white p-4 rounded-lg border border-gray-200"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                                <Book className="h-5 w-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">
                                                    {item.book?.title}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    by {item.book?.author}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm text-gray-500">
                                                Quantity
                                            </p>
                                            <p className="text-lg font-bold text-gray-900">
                                                {item.quantity}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-end space-x-4">
                        <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                        >
                            <X className="h-4 w-4 mr-2" />
                            Reset
                        </button>

                        <Link
                            href={route("book-loans.index")}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </Link>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center px-6 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {processing ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                    Updating...
                                </>
                            ) : (
                                <>
                                    <Save className="h-4 w-4 mr-2" />
                                    Update Loan
                                </>
                            )}
                        </motion.button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
