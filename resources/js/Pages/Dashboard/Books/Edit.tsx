import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { motion } from "framer-motion";
import { BookOpen, Save, X, User, Calendar, Hash } from "lucide-react";
import { FormEventHandler } from "react";
import { BookEditProps } from "./types";

export default function BooksEdit({ book }: BookEditProps) {
    const { data, setData, put, processing, errors, reset } = useForm({
        title: book.title || "",
        author: book.author || "",
        isbn: book.isbn || "",
        published_date: book.published_date || "",
    });

    const breadcrumbs = [
        { label: "Management", href: route("dashboard") },
        { label: "Books", href: route("books.index") },
        { label: "Edit Book", active: true },
    ];

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route("books.update", book.id));
    };

    const handleReset = () => {
        if (confirm("Are you sure you want to discard your changes?")) {
            reset();
        }
    };

    return (
        <AuthenticatedLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Book - ${book.title}`} />

            <div className="space-y-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between"
                >
                    <div className="flex items-center space-x-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Edit Book
                            </h1>
                            <p className="mt-1 text-sm text-gray-600">
                                Update the information for{" "}
                                <span className="font-semibold">
                                    "{book.title}"
                                </span>
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Form Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-lg shadow-sm border border-gray-200"
                >
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 bg-amber-100 rounded-lg flex items-center justify-center">
                                {/* Menggunakan warna Amber/Oranye untuk membedakan mode Edit */}
                                <BookOpen className="h-5 w-5 text-amber-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">
                                    Edit Book Details
                                </h2>
                                <p className="text-sm text-gray-600">
                                    Update the details below
                                </p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={submit} className="p-6 space-y-6">
                        {/* Title Field */}
                        <div>
                            <label
                                htmlFor="title"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Book Title{" "}
                                <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <BookOpen className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    id="title"
                                    type="text"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData("title", e.target.value)
                                    }
                                    className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                        errors.title
                                            ? "border-red-300 text-red-900 placeholder-red-300"
                                            : "border-gray-300"
                                    }`}
                                    placeholder="Enter book title"
                                />
                            </div>
                            {errors.title && (
                                <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-2 text-sm text-red-600"
                                >
                                    {errors.title}
                                </motion.p>
                            )}
                        </div>

                        {/* Author Field */}
                        <div>
                            <label
                                htmlFor="author"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Author <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    id="author"
                                    type="text"
                                    value={data.author}
                                    onChange={(e) =>
                                        setData("author", e.target.value)
                                    }
                                    className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                        errors.author
                                            ? "border-red-300 text-red-900 placeholder-red-300"
                                            : "border-gray-300"
                                    }`}
                                    placeholder="Enter author name"
                                />
                            </div>
                            {errors.author && (
                                <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-2 text-sm text-red-600"
                                >
                                    {errors.author}
                                </motion.p>
                            )}
                        </div>

                        {/* ISBN and Published Year - Grid Layout */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* ISBN Field */}
                            <div>
                                <label
                                    htmlFor="isbn"
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    ISBN <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Hash className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="isbn"
                                        type="text"
                                        value={data.isbn}
                                        onChange={(e) =>
                                            setData("isbn", e.target.value)
                                        }
                                        className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                            errors.isbn
                                                ? "border-red-300 text-red-900 placeholder-red-300"
                                                : "border-gray-300"
                                        }`}
                                        placeholder="Enter ISBN"
                                    />
                                </div>
                                {errors.isbn && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-2 text-sm text-red-600"
                                    >
                                        {errors.isbn}
                                    </motion.p>
                                )}
                            </div>

                            {/* Published Year Field */}
                            <div>
                                <label
                                    htmlFor="published_date"
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Published Year{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Calendar className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="published_date"
                                        type="number"
                                        value={data.published_date}
                                        onChange={(e) =>
                                            setData(
                                                "published_date",
                                                e.target.value
                                            )
                                        }
                                        min="0"
                                        max={new Date().getFullYear()}
                                        className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                            errors.published_date
                                                ? "border-red-300 text-red-900 placeholder-red-300"
                                                : "border-gray-300"
                                        }`}
                                        placeholder="Enter published year"
                                    />
                                </div>
                                {errors.published_date && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-2 text-sm text-red-600"
                                    >
                                        {errors.published_date}
                                    </motion.p>
                                )}
                            </div>
                        </div>

                        {/* Info Box */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <svg
                                        className="h-5 w-5 text-blue-400"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                                <div className="ml-3 flex-1">
                                    <p className="text-sm text-blue-700">
                                        Make sure the ISBN is unique unless you
                                        are correcting a typo for this specific
                                        book.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                            >
                                <X className="h-4 w-4 mr-2" />
                                Revert Changes
                            </button>

                            <Link
                                href={route("books.index")}
                                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                            >
                                Cancel
                            </Link>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center px-6 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                {processing ? (
                                    <>
                                        <svg
                                            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            ></circle>
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            ></path>
                                        </svg>
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="h-4 w-4 mr-2" />
                                        Update Book
                                    </>
                                )}
                            </motion.button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AuthenticatedLayout>
    );
}
