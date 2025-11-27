import { motion } from "framer-motion";
import {
    X,
    User,
    Book,
    Calendar,
    Clock,
    CheckCircle,
    XCircle,
    Mail,
    Phone,
    MapPin,
} from "lucide-react";
import { useForm } from "@inertiajs/react";
import { FormEventHandler, useState } from "react";
import { ApplicationDetailModalProps } from "../types";

export default function ApplicationDetailModal({
    loan,
    isOpen,
    onClose,
    isAdmin,
}: ApplicationDetailModalProps) {
    const [showRejectForm, setShowRejectForm] = useState(false);

    const approveForm = useForm({});
    const rejectForm = useForm({
        rejection_reason: "",
    });

    const handleApprove: FormEventHandler = (e) => {
        e.preventDefault();
        approveForm.post(route("loan-applications.approve", loan.id), {
            onSuccess: () => {
                onClose();
            },
        });
    };

    const handleReject: FormEventHandler = (e) => {
        e.preventDefault();
        rejectForm.post(route("loan-applications.reject", loan.id), {
            onSuccess: () => {
                onClose();
            },
        });
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <>
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
                    >
                        {/* Header */}
                        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between z-10">
                            <div>
                                <h2 className="text-xl font-bold text-white">
                                    Application Details
                                </h2>
                                <p className="text-blue-100 text-sm mt-1">
                                    #LOAN-{loan.id.toString().padStart(4, "0")}
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
                            >
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="overflow-y-auto max-h-[calc(90vh-200px)]">
                            <div className="p-6 space-y-6">
                                {/* Customer Info */}
                                {isAdmin && loan.customer && (
                                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                            <User className="h-5 w-5 mr-2 text-blue-600" />
                                            Customer Information
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center overflow-hidden">
                                                    {loan.customer.avatar ? (
                                                        <img
                                                            src={
                                                                loan.customer
                                                                    .avatar
                                                            }
                                                            alt={
                                                                loan.customer
                                                                    .name
                                                            }
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <User className="h-6 w-6 text-white" />
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-500">
                                                        Name
                                                    </p>
                                                    <p className="font-semibold text-gray-900">
                                                        {loan.customer.name}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Mail className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-sm text-gray-500">
                                                        Email
                                                    </p>
                                                    <p className="text-sm text-gray-900">
                                                        {loan.customer.email}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Phone className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-sm text-gray-500">
                                                        Phone
                                                    </p>
                                                    <p className="text-sm text-gray-900">
                                                        {loan.customer.phone ||
                                                            "Not provided"}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-start space-x-3">
                                                <MapPin className="h-5 w-5 text-gray-400 mt-1" />
                                                <div>
                                                    <p className="text-sm text-gray-500">
                                                        Address
                                                    </p>
                                                    <p className="text-sm text-gray-900">
                                                        {loan.customer
                                                            .address ||
                                                            "Not provided"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Loan Details */}
                                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                        <Calendar className="h-5 w-5 mr-2 text-gray-600" />
                                        Loan Information
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Requested Date
                                            </p>
                                            <p className="font-medium text-gray-900 mt-1">
                                                {formatDate(loan.loaned_at)}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Due Date
                                            </p>
                                            <p className="font-medium text-gray-900 mt-1">
                                                {loan.due_date
                                                    ? formatDate(loan.due_date)
                                                    : "Not specified"}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Application Time
                                            </p>
                                            <p className="font-medium text-gray-900 mt-1 flex items-center">
                                                <Clock className="h-4 w-4 mr-2 text-gray-400" />
                                                {new Date(
                                                    loan.created_at || ""
                                                ).toLocaleTimeString("en-US", {
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                })}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Status
                                            </p>
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 border border-yellow-200 mt-1">
                                                <Clock className="h-3 w-3 mr-1" />
                                                Pending Review
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Books List */}
                                <div className="border border-gray-200 rounded-lg overflow-hidden">
                                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                                        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                                            <Book className="h-5 w-5 mr-2 text-gray-600" />
                                            Requested Books (
                                            {loan.bookLoanItems?.length || 0})
                                        </h3>
                                    </div>
                                    <div className="divide-y divide-gray-200">
                                        {loan.bookLoanItems?.map(
                                            (item, index) => (
                                                <div
                                                    key={item.id}
                                                    className="p-4 hover:bg-gray-50 transition-colors"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center space-x-4">
                                                            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                                                <Book className="h-6 w-6 text-blue-600" />
                                                            </div>
                                                            <div>
                                                                <h4 className="font-semibold text-gray-900">
                                                                    {item.book
                                                                        ?.title ||
                                                                        "Unknown Title"}
                                                                </h4>
                                                                <p className="text-sm text-gray-500">
                                                                    by{" "}
                                                                    {item.book
                                                                        ?.author ||
                                                                        "Unknown Author"}
                                                                </p>
                                                                {item.book
                                                                    ?.isbn && (
                                                                    <p className="text-xs text-gray-400 mt-1">
                                                                        ISBN:{" "}
                                                                        {
                                                                            item
                                                                                .book
                                                                                .isbn
                                                                        }
                                                                    </p>
                                                                )}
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
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>

                                {/* Reject Form (Admin Only) */}
                                {isAdmin && showRejectForm && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="bg-red-50 border border-red-200 rounded-lg p-6"
                                    >
                                        <h4 className="text-lg font-semibold text-red-900 mb-4">
                                            Rejection Reason
                                        </h4>
                                        <form onSubmit={handleReject}>
                                            <textarea
                                                value={
                                                    rejectForm.data
                                                        .rejection_reason
                                                }
                                                onChange={(e) =>
                                                    rejectForm.setData(
                                                        "rejection_reason",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Provide a reason for rejection (optional)..."
                                                rows={4}
                                                className="w-full border border-red-300 rounded-lg p-3 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                            />
                                            {rejectForm.errors
                                                .rejection_reason && (
                                                <p className="mt-2 text-sm text-red-600">
                                                    {
                                                        rejectForm.errors
                                                            .rejection_reason
                                                    }
                                                </p>
                                            )}
                                            <div className="flex gap-3 mt-4">
                                                <button
                                                    type="submit"
                                                    disabled={
                                                        rejectForm.processing
                                                    }
                                                    className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                >
                                                    {rejectForm.processing ? (
                                                        <>
                                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                                            Rejecting...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <XCircle className="h-4 w-4 mr-2" />
                                                            Confirm Rejection
                                                        </>
                                                    )}
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setShowRejectForm(false)
                                                    }
                                                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </form>
                                    </motion.div>
                                )}
                            </div>
                        </div>

                        {/* Footer Actions (Admin Only) */}
                        {isAdmin && !showRejectForm && (
                            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex gap-3">
                                <button
                                    onClick={() => setShowRejectForm(true)}
                                    disabled={approveForm.processing}
                                    className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-white border-2 border-red-300 text-red-700 rounded-lg hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                                >
                                    <XCircle className="h-5 w-5 mr-2" />
                                    Reject Application
                                </button>
                                <button
                                    onClick={handleApprove}
                                    disabled={approveForm.processing}
                                    className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium shadow-lg"
                                >
                                    {approveForm.processing ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                            Approving...
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle className="h-5 w-5 mr-2" />
                                            Approve Application
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </>
    );
}
