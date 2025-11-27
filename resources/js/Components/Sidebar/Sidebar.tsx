import { Link, usePage } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, LogOut } from "lucide-react";
import { SidebarProps } from "./types";
import SidebarItem from "./SidebarItem";
import { menuSections } from "./menu";
import { PageProps } from "@/types";

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const { props, url } = usePage<PageProps>();
    const { auth } = props;
    const user = auth.user;

    const filteredSections = menuSections
        .filter(
            (section) =>
                !section.roles ||
                section.roles.includes(user.role as "admin" | "customer")
        )
        .map((section) => ({
            ...section,
            items: section.items
                .filter(
                    (item) =>
                        !item.roles ||
                        item.roles.includes(user.role as "admin" | "customer")
                )
                .map((item) => ({
                    ...item,
                    active: url.startsWith(item.href),
                })),
        }))
        .filter((section) => section.items.length > 0);

    return (
        <>
            {/* Overlay for mobile */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-gray-900/50 z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{
                    x: isOpen ? 0 : -320,
                }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl lg:translate-x-0 lg:static"
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                        <Link href="/" className="flex items-center space-x-2">
                            <BookOpen className="h-8 w-8 text-blue-600" />
                            <span className="text-xl font-bold text-gray-900">
                                Library Online
                            </span>
                        </Link>
                        <button
                            onClick={onClose}
                            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    {/* User Info */}
                    <div className="px-6 py-4 border-b border-gray-200">
                        <div className="flex items-center space-x-3">
                            <div className="flex-shrink-0">
                                {user.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="h-10 w-10 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center">
                                        <span className="text-white font-medium text-sm">
                                            {user.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                    {user.name}
                                </p>
                                <p className="text-xs text-gray-500 truncate">
                                    {user.email}
                                </p>
                                <span
                                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                                        user.role === "admin"
                                            ? "bg-purple-100 text-purple-800"
                                            : "bg-green-100 text-green-800"
                                    }`}
                                >
                                    {user.role === "admin"
                                        ? "Admin"
                                        : "Customer"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 overflow-y-auto px-4 py-4">
                        <div className="space-y-6">
                            {filteredSections.map((section, index) => (
                                <div key={index}>
                                    <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                        {section.title}
                                    </h3>
                                    <div className="space-y-1">
                                        {section.items.map(
                                            (item, itemIndex) => (
                                                <SidebarItem
                                                    key={itemIndex}
                                                    item={item}
                                                    onClick={onClose}
                                                />
                                            )
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </nav>

                    {/* Logout Button */}
                    <div className="px-6 py-4 border-t border-gray-200">
                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                            <LogOut className="h-5 w-5" />
                            <span className="text-sm font-medium">Logout</span>
                        </Link>
                    </div>
                </div>
            </motion.aside>
        </>
    );
}
