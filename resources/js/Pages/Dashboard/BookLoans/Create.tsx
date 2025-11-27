import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { motion } from "framer-motion";
import {
    Save,
    User,
    Calendar,
    Book,
    Plus,
    Trash2,
    AlertCircle,
} from "lucide-react";
import { FormEventHandler } from "react";
import { BookLoansCreateProps } from "./types";

interface BookInput {
    id: string;
    quantity: number;
}

export default function BookLoansCreate({ books }: BookLoansCreateProps) {
    const defaultDueDate = new Date();
    defaultDueDate.setDate(defaultDueDate.getDate() + 7);

    const { data, setData, post, processing, errors } = useForm({
        loaned_at: new Date().toISOString().split("T")[0],
        due_date: defaultDueDate.toISOString().split("T")[0],
        books: [{ id: "", quantity: 1 }] as BookInput[],
    });

    const breadcrumbs = [
        { label: "Management", href: route("dashboard") },
        { label: "Pinjaman Saya", href: route("book-loans.index") },
        { label: "Buat Pinjaman", active: true },
    ];

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route("book-loans.store"));
    };

    const addBookRow = () => {
        setData("books", [...data.books, { id: "", quantity: 1 }]);
    };

    const removeBookRow = (index: number) => {
        const newBooks = data.books.filter((_, i) => i !== index);
        setData("books", newBooks);
    };

    const updateBookRow = (
        index: number,
        field: keyof BookInput,
        value: string | number
    ) => {
        const newBooks = [...data.books];
        newBooks[index] = { ...newBooks[index], [field]: value };
        setData("books", newBooks);
    };

    return (
        <AuthenticatedLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Book Loan" />

            <div className="space-y-6">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between"
                >
                    <div className="flex items-center space-x-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Create New Loan
                            </h1>
                            <p className="mt-1 text-sm text-gray-600">
                                Record a new book lending transaction
                            </p>
                        </div>
                    </div>
                </motion.div>

                <form onSubmit={submit} className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
                    >
                        <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
                            <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <User className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">
                                    Loan Information
                                </h2>
                                <p className="text-sm text-gray-600">
                                    Who is borrowing and when?
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                                        className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                {errors.loaned_at && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.loaned_at}
                                    </p>
                                )}
                            </div>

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
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
                    >
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                            <div className="flex items-center space-x-3">
                                <div className="h-10 w-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                                    <Book className="h-5 w-5 text-indigo-600" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900">
                                        Books to Loan
                                    </h2>
                                    <p className="text-sm text-gray-600">
                                        Add books to this transaction
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={addBookRow}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 transition-colors"
                            >
                                <Plus className="h-4 w-4 mr-1" />
                                Add Book
                            </button>
                        </div>

                        {/* @ts-ignore */}
                        {errors.books && (
                            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-center text-red-700 text-sm">
                                <AlertCircle className="h-4 w-4 mr-2" />
                                Please select at least one book.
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
                                                    e.target.value
                                                )
                                            }
                                            className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                        >
                                            <option value="">
                                                -- Select a Book --
                                            </option>
                                            {books.map((b) => (
                                                <option key={b.id} value={b.id}>
                                                    {b.title}
                                                </option>
                                            ))}
                                        </select>
                                        {/* @ts-ignore */}
                                        {errors[`books.${index}.id`] && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {/* @ts-ignore */}
                                                {errors[`books.${index}.id`]}
                                            </p>
                                        )}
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
                                            className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                        />
                                    </div>

                                    <div className="pt-5">
                                        <button
                                            type="button"
                                            onClick={() => removeBookRow(index)}
                                            disabled={data.books.length === 1}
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

                    <div className="flex items-center justify-end space-x-4">
                        <Link
                            href={route("book-loans.index")}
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
                                <>Processing...</>
                            ) : (
                                <>
                                    <Save className="h-4 w-4 mr-2" />
                                    Save Loan Record
                                </>
                            )}
                        </motion.button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
